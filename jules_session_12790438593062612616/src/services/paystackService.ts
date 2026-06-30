export const initializePaystackPayment = (config: any) => {
  console.log('Initializing Paystack Payment', config);
  // Mocking the payment process
  setTimeout(() => {
    config.onSuccess('REF-' + Math.random().toString(36).substring(2, 9).toUpperCase());
  }, 2000);
};
