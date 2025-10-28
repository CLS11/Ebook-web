import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Refund Policy - KitVault',
  description: 'Refund Policy for KitVault digital products',
};

export default function RefundPolicyPage() {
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
          <h1 className="text-3xl sm:text-4xl font-black text-yellow-500 mb-2">Refund Policy</h1>
          <p className="text-xs sm:text-sm text-gray-400 mb-8 sm:mb-10">Effective Date: 1st July 2025</p>

          <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8">
            Thank you for choosing KitVault, powered by Blueskript Technologies. We appreciate your trust in our digital products and are committed to ensuring a smooth and transparent purchase experience.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">1. Digital Product Policy</h2>
          <p className="text-sm text-gray-400 mb-4">All KitVault products—including templates, guides, toolkits, and digital downloads—are non-tangible and instantly accessible upon purchase. Once a digital file or bundle has been delivered, accessed, or downloaded, all sales are considered final and non-refundable.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">2. No Returns or Exchanges</h2>
          <p className="text-sm text-gray-400 mb-4">Because our products are digital in nature:</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-400 ml-4 mb-4">
            <li>We do not accept returns, cancellations, or exchanges once payment is confirmed.</li>
            <li>Please review all product descriptions, previews, and inclusions carefully before completing your purchase.</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">3. Eligible Refunds (Exceptional Cases Only)</h2>
          <p className="text-sm text-gray-400 mb-2">Refunds may be considered only under the following circumstances:</p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-gray-400 ml-4 mb-4">
            <li><strong>Duplicate Purchase:</strong> If you accidentally purchased the same item twice using the same email or payment account.</li>
            <li><strong>Technical Issue:</strong> If you were unable to download your product due to a verified technical error on our side.</li>
          </ol>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">4. Contact Us</h2>
          <p className="text-sm text-gray-400 mb-4">📧 Support Email: <strong>docucore7@gmail.com</strong></p>
        </div>
      </section>
    </div>
  );
}