import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy - KitVault',
  description: 'Shipping and Delivery Policy for KitVault digital products',
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-40 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400">
              <span>← Back to Home</span>
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-black text-yellow-500 mb-2">Shipping & Delivery Policy</h1>
          <p className="text-xs sm:text-sm text-gray-400 mb-8 sm:mb-10">Effective Date: 1st July 2025</p>

          <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8">
            Welcome to KitVault, powered by Blueskript Technologies. We specialize in providing high-quality digital products, templates, and educational kits designed for entrepreneurs, creators, and businesses.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">1. Digital Product Delivery</h2>
          <ul className="list-disc list-inside space-y-2 text-sm text-gray-400 ml-4 mb-4">
            <li>All products offered by KitVault are digitally delivered via email or secure download link.</li>
            <li>Upon successful payment, you will receive instant access to your purchased files through the email address or account you used during checkout.</li>
            <li>You will not receive any physical product or printed material.</li>
          </ul>
          <p className="text-sm text-gray-400 mb-4">If you do not receive your download link within 15 minutes of payment, please check your spam or promotions folder. If it&apos;s still missing, contact our support team and we&apos;ll resend your access immediately.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">2. No Physical Shipping</h2>
          <ul className="list-disc list-inside space-y-2 text-sm text-gray-400 ml-4 mb-4">
            <li>KitVault does not ship, courier, or deliver any physical goods.</li>
            <li>Our entire catalog consists of downloadable digital resources — including templates, guides, and digital kits.</li>
            <li>Since these products are intangible, no shipping fees, delivery time, or logistics are involved.</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">3. Failed or Delayed Delivery</h2>
          <p className="text-sm text-gray-400 mb-2">While digital access is usually instant, occasional delays may occur due to:</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-400 ml-4 mb-4">
            <li>Payment gateway processing time.</li>
            <li>Internet connectivity or email filtering.</li>
            <li>Technical issues on our server or user&apos;s end.</li>
          </ul>
          <p className="text-sm text-gray-400 mb-4">If you experience any delay or fail to receive your product, please contact us immediately with your order ID and registered email so we can manually verify and resend your access.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">4. Account & Download Access</h2>
          <ul className="list-disc list-inside space-y-2 text-sm text-gray-400 ml-4 mb-4">
            <li>Once you&apos;ve completed your purchase, access will be granted to the email ID used during payment.</li>
            <li>Please ensure you provide a valid and active email address while placing your order.</li>
            <li>You are responsible for maintaining the confidentiality of your account and downloaded files.</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">5. Contact Us</h2>
          <p className="text-sm text-gray-300 font-semibold mb-2">
            For any questions, clarifications, or issues related to product access or delivery, you can reach our support team at:
          </p>
          <p className="text-sm text-gray-300 font-semibold">
            📧 Email: docucore7@gmail.com
          </p>
          <p className="text-sm text-gray-400 mt-2">Our team typically responds within 24–48 business hours.</p>
          <p className="text-sm text-gray-300 mt-6">Thank you for choosing KitVault. We&apos;re committed to ensuring that your digital experience is seamless, secure, and instantly accessible.</p>
        </div>
      </section>
    </div>
  );
}