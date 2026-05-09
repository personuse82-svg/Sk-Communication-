import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Define API routes FIRST
  app.post('/api/send-email', async (req, res) => {
    try {
      const { customerName, phone, address, orderType, paymentStatus, deliveryType, details } = req.body;
      const adminEmail = 'rehan2khan002@gmail.com';
      
      const emailContent = `
        New Order Received!
        
        Customer Name: ${customerName}
        Phone: ${phone}
        Address: ${address}
        Order Type: ${orderType}
        Payment Status: ${paymentStatus}
        Delivery Type: ${deliveryType}
        
        Details:
        ${JSON.stringify(details, null, 2)}
        
        Time: ${new Date().toLocaleString()}
      `;

      if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD) {
        let transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.SMTP_EMAIL,
            pass: process.env.SMTP_PASSWORD
          }
        });

        await transporter.sendMail({
          from: process.env.SMTP_EMAIL,
          to: adminEmail,
          subject: `New Order: ${orderType} - ${customerName}`,
          text: emailContent
        });
        console.log('Email sent successfully');
      } else {
        console.log('SMTP credentials missing, simulate sending email:');
        console.log(emailContent);
      }
      res.json({ success: true });
    } catch (error) {
      console.error('Error sending email:', error);
      res.status(500).json({ error: 'Failed to send email' });
    }
  });

  // Mock Payment API
  app.post('/api/create-order', (req, res) => {
    // Generate a mock secure transaction ID
    const transactionId = 'txn_' + Math.random().toString(36).substr(2, 9);
    res.json({ transactionId, success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
