import { auth } from './firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

import { collection, doc, setDoc } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, storage } from './firebase';

export async function uploadFile(file: File, path: string, onProgress?: (pct: number) => void): Promise<string> {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file);

    return new Promise((resolve, reject) => {
        uploadTask.on('state_changed', 
            (snapshot) => {
                if (onProgress) {
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    onProgress(progress);
                }
            }, 
            (error) => {
                console.error("Upload failed", error);
                reject(error);
            }, 
            async () => {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                resolve(downloadURL);
            }
        );
    });
}

export async function submitOrder(user: any, orderData: any) {
  const orderId = 'ORD_' + Math.random().toString(36).substr(2, 9).toUpperCase();
  
  const finalOrder = {
    orderId,
    userId: user.uid,
    orderType: orderData.orderType,
    items: orderData.items || [],
    totalAmount: orderData.totalAmount || 0,
    status: 'pending',
    paymentStatus: orderData.paymentStatus || 'pending',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    ...orderData.details
  };

  try {
    await setDoc(doc(db, 'orders', orderId), finalOrder);
    
    // Call server to send email
    fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: user.displayName || user.email,
        phone: user.phoneNumber || 'N/A',
        address: orderData.address || 'N/A',
        orderType: orderData.orderType,
        paymentStatus: orderData.paymentStatus || 'pending',
        deliveryType: orderData.deliveryType || 'Standard',
        details: orderData
      })
    }).catch(e => console.error('Email error:', e));

    return orderId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'orders');
    throw error;
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo, null, 2));
  throw new Error(JSON.stringify(errInfo));
}
