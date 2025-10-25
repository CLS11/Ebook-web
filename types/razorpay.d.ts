// src/types/razorpay.d.ts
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
  handler: (response: RazorpayResponse) => void;
  modal: {
    ondismiss: () => void;
  };
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open(): void;
  close(): void;
}

// Facebook Pixel types
interface FacebookPixelEvent {
  (action: 'track', eventName: string, params?: Record<string, any>, options?: { eventID: string }): void;
  (action: 'init', pixelId: string): void;
}

// Google Tag Manager types
interface GTMDataLayer {
  push(data: Record<string, any>): void;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
    fbq: FacebookPixelEvent;
    dataLayer: GTMDataLayer;
  }
}

export {};