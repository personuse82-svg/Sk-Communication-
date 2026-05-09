export async function processRazorpayPayment(amount: number, user: any, onPaymentSuccess: (paymentInfo: any) => void, onPaymentError: (error: any) => void) {
  // Check if Razorpay is loaded in window
  if (!(window as any).Razorpay) {
     const script = document.createElement('script');
     script.src = 'https://checkout.razorpay.com/v1/checkout.js';
     document.body.appendChild(script);
     
     await new Promise(resolve => setTimeout(resolve, 2000)); // wait for load
  }

  // If Razorpay keys aren't configured in the environment, we use a mock simulation
  if (!import.meta.env.VITE_RAZORPAY_KEY) {
      console.warn("No VITE_RAZORPAY_KEY found. Simulating payment success.");
      setTimeout(() => {
          onPaymentSuccess({ paymentId: 'mock_pay_' + Date.now(), status: 'simulated' });
      }, 1500);
      return;
  }

  // Real Razorpay setup
  const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY, // Enter the Key ID generated from the Dashboard
      amount: amount * 100, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency: "INR",
      name: "NeoPlatform Business",
      description: "Service Order Transaction",
      image: "https://yourlogo.com/logo.png", // Add logo URL if available
      handler: function (response: any) {
          onPaymentSuccess(response);
      },
      prefill: {
          name: user ? user.displayName : "",
          email: user ? user.email : "",
      },
      theme: {
          color: "#3B82F6"
      }
  };

  const rzp = new (window as any).Razorpay(options);
  rzp.on('payment.failed', function (response: any) {
      onPaymentError(response.error);
  });
  
  rzp.open();
}
