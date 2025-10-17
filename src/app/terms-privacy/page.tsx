import React from 'react';

export default function TermsPrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-yellow-500 mb-2">Privacy Policy & Copyright Policy</h1>
        <p className="text-sm text-gray-400 mb-10">Effective Date: 1st July 2025</p>

        <p className="text-gray-300 mb-8">
          Welcome to **KitVault**, offering ready-to-use business templates, resources, and educational materials for startups, entrepreneurs, and freelancers. Your privacy and trust are extremely important to us. This policy explains how we collect, use, store, and protect your personal information and how we handle copyright compliance related to our digital products.
        </p>

        {/* --- 1. Information We Collect --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">1. Information We Collect</h2>
        
        <h3 className="text-xl font-semibold mb-2 text-yellow-500/80">A. Information You Provide</h3>
        <p className="text-gray-400 mb-2">We collect personal information you share with us directly when you:</p>
        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-4 mb-4">
          <li>Create an account or place an order.</li>
          <li>Subscribe to our newsletter or marketing updates.</li>
          <li>Contact us for support or inquiries.</li>
        </ul>
        <p className="text-gray-400 mb-2">This may include: Your full name, email address, phone number, and billing address. Order details and payment confirmation (processed securely via third-party gateways). Messages or communication you send through our website or email.</p>

        <h3 className="text-xl font-semibold mt-4 mb-2 text-yellow-500/80">B. Information Collected Automatically</h3>
        <p className="text-gray-400 mb-2">When you browse our website, we may automatically collect:</p>
        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-4 mb-4">
          <li>IP address, browser type, and device details.</li>
          <li>Pages visited, time spent, and interactions via cookies or similar technologies.</li>
          <li>General location and usage data for analytics and fraud prevention.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4 mb-2 text-yellow-500/80">C. Information from Third Parties</h3>
        <p className="text-gray-400">We may receive limited information from: Payment gateways (e.g., Razorpay, Stripe, PayPal). Analytics and marketing partners like Meta, Google Analytics, and others.</p>


        {/* --- 2. How We Use Your Information --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">2. How We Use Your Information</h2>
        <p className="text-gray-400 mb-4">We use your personal data to:</p>
        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-4 mb-4">
          <li>Process your order and deliver digital downloads.</li>
          <li>Send receipts, confirmations, and updates about your purchases.</li>
          <li>Provide customer support and respond to inquiries.</li>
          <li>Improve website performance and optimize your experience.</li>
          <li>Send occasional promotional content (optional — you can unsubscribe anytime).</li>
          <li>Protect against fraud or misuse of our website.</li>
        </ul>
        <p className="text-gray-400 font-semibold">We do not sell or rent your personal information to any third party.</p>
        
        {/* --- 3. Cookies and Tracking --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">3. Cookies and Tracking</h2>
        <p className="text-gray-400 mb-4">KitVault uses cookies to: Keep you logged in and remember preferences. Track website performance and traffic analytics. Personalize content and product recommendations. You may disable cookies in your browser settings; however, some site features may not function properly.</p>
        
        {/* --- 4. Payment and Data Security --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">4. Payment and Data Security</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-4 mb-4">
          <li>All transactions are securely processed by trusted gateways such as Razorpay, Stripe, or PayPal.</li>
          <li>We do not store or access your credit/debit card, UPI, or banking information.</li>
          <li>These payment providers comply with PCI-DSS (Payment Card Industry Data Security Standard) for maximum safety.</li>
          <li>Our site uses SSL encryption and standard security protocols to protect your information from unauthorized access or misuse.</li>
        </ul>

        {/* --- 5. Third-Party Services --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">5. Third-Party Services</h2>
        <p className="text-gray-400 mb-2">Our website may contain links or integrations with third-party tools or websites. Please note:</p>
        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-4 mb-4">
          <li>Once you leave our site or are redirected elsewhere, this Privacy Policy no longer applies.</li>
          <li>We encourage you to review the privacy policies of those external platforms.</li>
        </ul>

        {/* --- 6. Copyright and Content Ownership --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">6. Copyright and Content Ownership</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-4 mb-4">
          <li>KitVault offers digital materials that are: Originally created, customized, or significantly modified by our team, or Inspired by publicly available materials and shared under fair-use or educational guidelines.</li>
          <li>We do not claim ownership of third-party intellectual property and make every effort to comply with copyright and fair-use principles.</li>
          <li>If you believe any product or file on our site infringes your rights, please contact us immediately at **docucore7@gmail.com**. We will investigate and remove or modify the material as necessary.</li>
        </ul>
        <div className="bg-zinc-900 border border-zinc-700 p-4 rounded-lg mt-4 mb-8">
            <p className="text-sm font-semibold text-red-400">Disclaimer:</p>
            <p className="text-sm text-gray-400">Some resources, templates, and documents offered on KitVault are inspired by or derived from publicly available materials and are modified for educational, informational, or small-business use. We respect intellectual property and do not intentionally infringe upon the copyrights of any creator, author, or organization.</p>
        </div>


        {/* --- 7. DMCA Compliance --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">7. DMCA Compliance</h2>
        <p className="text-gray-400 mb-2">In accordance with the Digital Millennium Copyright Act (DMCA) and international copyright laws, KitVault responds promptly to valid takedown requests.</p>
        <p className="text-gray-400 mb-2">To file a DMCA claim, please include: Your full name and contact details. The URL and description of the content in question. Proof of ownership or authorization. Upon verification, the content will be reviewed and removed or restricted within a reasonable timeframe.</p>

        {/* --- 8. Your Rights --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">8. Your Rights</h2>
        <p className="text-gray-400 mb-2">You have the right to: Access or review your personal information. Request correction or deletion of your data. Withdraw consent for promotional emails at any time. To exercise these rights, contact **docucore7@gmail.com**.</p>
        
        {/* --- 9. Data Retention --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">9. Data Retention</h2>
        <p className="text-gray-400 mb-2">We retain your personal data only as long as necessary to: Complete transactions and provide support. Comply with legal, tax, and accounting obligations. After that, your data is securely deleted or anonymized.</p>

        {/* --- 10. Age of Consent --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">10. Age of Consent</h2>
        <p className="text-gray-400 mb-2">By using this site, you confirm that you are at least the age of majority in your country of residence or have given consent for your minor dependents to use this site.</p>

        {/* --- 11. Policy Updates --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">11. Policy Updates</h2>
        <p className="text-gray-400 mb-2">We may update this Privacy Policy from time to time. Updates take effect immediately upon posting, and the revised date will appear at the top of this page. Significant changes will be announced on our website or via email notification.</p>

        {/* --- 12. Contact Us --- */}
        <h2 className="text-2xl font-bold mt-8 mb-4">12. Contact Us</h2>
        <p className="text-gray-400 mb-2">For questions, concerns, or privacy-related requests, please contact:</p>
        <p className="text-gray-300 font-semibold">KitVault<br/>
        Operated by Blueskript Technologies<br/>
        📧 docucore7@gmail.com</p>

        <p className="text-gray-400 mt-8">Thank you for trusting KitVault. We’re committed to protecting your data, respecting intellectual property, and building a transparent, safe, and valuable digital experience for all our users.</p>
      </div>
    </div>
  );
}