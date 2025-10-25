'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle } from 'lucide-react';
import { useEffect } from 'react';
import Link from 'next/link';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order') || 'N/A';
  const amount = parseInt(searchParams.get('amount') || '29900');
  const eventId = searchParams.get('event_id') || '';

  const driveLink = process.env.NEXT_PUBLIC_DRIVE_LINK_URL || "https://drive.google.com/drive/folders/1N4VSPGGz9cifzJUdr8EyVdkUDl_0Y-Xu?usp=sharing";

  useEffect(() => {
    // Fire Meta Pixel Purchase event with deduplication
    if (typeof window !== 'undefined' && window.fbq && eventId) {
      window.fbq('track', 'Purchase', {
        value: amount / 100,
        currency: 'INR',
        content_ids: ['startup_vault'],
        content_type: 'product'
      }, { eventID: eventId });
      
      console.log('Purchase event fired:', { orderId, amount, eventId });
    }

    // Fire GTM Purchase event
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({
        event: 'purchase',
        ecommerce: {
          transaction_id: orderId,
          value: amount / 100,
          currency: 'INR',
          items: [{
            item_id: 'startup_vault',
            item_name: 'Startup Template Vault',
            price: amount / 100,
            quantity: 1
          }]
        }
      });
    }
  }, [orderId, amount, eventId]);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl border-2 border-yellow-500 p-8 sm:p-12 text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-yellow-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-black" />
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
            Payment Successful! 🎉
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-8">
            Thank you for your purchase! Your order has been confirmed.
          </p>

          <div className="bg-zinc-800/50 rounded-xl p-6 mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">Order ID:</span>
              <span className="font-mono text-yellow-500 text-sm">{orderId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Amount Paid:</span>
              <span className="text-2xl font-bold text-yellow-500">₹{amount / 100}</span>
            </div>
          </div>

          <div className="bg-yellow-500/10 border-2 border-yellow-500 rounded-xl p-6 mb-8">
            <p className="text-sm text-gray-300 mb-4">
              We&apos;ve sent a confirmation email with your access link to your registered email address.
            </p>
            <p className="text-sm text-gray-300 mb-6">
              You can also access your templates directly:
            </p>
            <a
              href={driveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition"
            >
              Access Your Templates →
            </a>
          </div>

          <p className="text-sm text-gray-400 mb-4">
            If you don&apos;t receive the email within 15 minutes, please check your spam folder or contact us at{' '}
            <a href="mailto:docucore7@gmail.com" className="text-yellow-500 hover:underline">
              docucore7@gmail.com
            </a>
          </p>

          <Link
            href="/"
            className="inline-block text-yellow-500 hover:text-yellow-400 font-semibold mt-4"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    }>
      <ThankYouContent />
    </Suspense>
  );
}