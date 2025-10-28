import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy - KitVault',
  description: 'Privacy Policy and Copyright Policy for KitVault',
};

export default function PrivacyPolicyPage() {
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
          <h1 className="text-3xl sm:text-4xl font-black text-yellow-500 mb-2">Privacy Policy & Copyright Policy</h1>
          <p className="text-xs sm:text-sm text-gray-400 mb-8 sm:mb-10">Effective Date: 1st July 2025</p>

          <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8">
            Welcome to <strong>KitVault</strong>, offering ready-to-use business templates, resources, and educational materials for startups, entrepreneurs, and freelancers. Your privacy and trust are extremely important to us.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">1. Information We Collect</h2>
          <h3 className="text-lg font-semibold mb-2 text-yellow-500/80">A. Information You Provide</h3>
          <p className="text-sm text-gray-400 mb-2">We collect personal information when you create an account, place orders, or contact support.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">2. How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-400 ml-4 mb-4">
            <li>Process orders and deliver digital downloads</li>
            <li>Send receipts and order confirmations</li>
            <li>Provide customer support</li>
            <li>Improve website performance</li>
          </ul>
          <p className="text-sm text-gray-400 font-semibold mb-4">We do not sell or rent your personal information to any third party.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">3. Payment and Data Security</h2>
          <p className="text-sm text-gray-400 mb-4">All transactions are securely processed by Razorpay. We do not store your payment information.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">4. Copyright and Content Ownership</h2>
          <p className="text-sm text-gray-400 mb-4">KitVault offers digital materials that are originally created or modified by our team. If you believe any content infringes your rights, contact us at <strong>docucore7@gmail.com</strong>.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">5. Contact Us</h2>
          <p className="text-sm text-gray-300 font-semibold">
            KitVault<br />
            Operated by Blueskript Technologies<br />
            📧 docucore7@gmail.com
          </p>
        </div>
      </section>
    </div>
  );
}