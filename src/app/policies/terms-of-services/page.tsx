import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service - KitVault',
  description: 'Terms of Service for KitVault',
};

export default function TermsOfServicePage() {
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
          <h1 className="text-3xl sm:text-4xl font-black text-yellow-500 mb-2">Terms of Service</h1>
          <p className="text-xs sm:text-sm text-gray-400 mb-8 sm:mb-10">Effective Date: 1st July 2025</p>

          <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8">
            This website is operated by Blueskript Technologies under the brand name KitVault. Throughout the site, the terms &quot;we,&quot; &quot;us,&quot; and &quot;our&quot; refer to KitVault.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 1 – ONLINE STORE TERMS</h2>
          <p className="text-sm text-gray-400 mb-4">By agreeing to these Terms, you represent that you are at least the age of majority in your country or have given consent for your minor dependents to use this site. You may not use our products for any illegal or unauthorized purpose.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 2 – GENERAL CONDITIONS</h2>
          <p className="text-sm text-gray-400 mb-4">We reserve the right to refuse service to anyone at any time for any reason. You agree not to reproduce, duplicate, copy, sell, or resell any portion of the Service or products without express written permission from us.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 3 – ACCURACY AND TIMELINESS OF INFORMATION</h2>
          <p className="text-sm text-gray-400 mb-4">We are not responsible if information on this site is inaccurate or outdated. The materials provided are for general informational purposes only.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 4 – MODIFICATIONS TO SERVICE AND PRICES</h2>
          <p className="text-sm text-gray-400 mb-4">Prices for our digital products are subject to change without notice. We reserve the right to modify, discontinue, or limit access to our services at any time.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 5 – PRODUCTS OR SERVICES</h2>
          <p className="text-sm text-gray-400 mb-4">All products available through KitVault are digital downloads. No physical items are shipped. All digital products are non-returnable and non-refundable once accessed or downloaded.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 10 – PERSONAL INFORMATION</h2>
          <p className="text-sm text-gray-400 mb-4">Your submission of personal data through this site is governed by our Privacy Policy.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 12 – PROHIBITED USES</h2>
          <p className="text-sm text-gray-400 mb-2">You are prohibited from using our site or its content for:</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-400 ml-4 mb-4">
            <li>Unlawful purposes</li>
            <li>Infringement of intellectual property rights</li>
            <li>Harassment, abuse, or discrimination</li>
            <li>Uploading malware or viruses</li>
            <li>Collecting personal information of others</li>
            <li>Spamming, phishing, or scraping</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 13 – DISCLAIMER OF WARRANTIES & LIMITATION OF LIABILITY</h2>
          <p className="text-sm text-gray-400 mb-4">All services and digital products are provided &quot;as is&quot; and &quot;as available&quot;. In no event shall Blueskript Technologies be liable for any direct, indirect, incidental, or consequential damages arising from the use of our services.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 18 – GOVERNING LAW</h2>
          <p className="text-sm text-gray-400 mb-4">These Terms shall be governed by and construed in accordance with the laws of India. All disputes shall fall under the exclusive jurisdiction of courts located in Uttar Pradesh, India.</p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">SECTION 20 – CONTACT INFORMATION</h2>
          <p className="text-sm text-gray-300 font-semibold">
            Questions about these Terms of Service should be sent to:<br />
            📧 Email: docucore7@gmail.com<br />
            🏢 Company: Blueskript Technologies
          </p>
        </div>
      </section>
    </div>
  );
}