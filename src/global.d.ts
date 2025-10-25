// Global type declarations for window properties

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  handler: (response: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }) => void;
  modal: {
    ondismiss: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;
}

type FacebookPixelEvent = (
  track: string,
  event: string,
  params?: Record<string, unknown>,
  options?: Record<string, unknown>
) => void;

type GTMDataLayer = Array<Record<string, unknown>>;

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
    fbq?: FacebookPixelEvent;
    dataLayer?: GTMDataLayer;
  }
}

export {};