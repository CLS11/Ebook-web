"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle, X, Clock } from 'lucide-react';
import Image from 'next/image';

// Load Razorpay Script
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

function TermsPrivacySection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black" id="terms-privacy">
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
  );
}

function RefundPolicySection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black" id="refund-policy">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-black text-yellow-500 mb-2">Refund Policy</h1>
        <p className="text-xs sm:text-sm text-gray-400 mb-8 sm:mb-10">Effective Date: 1st July 2025</p>

        <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8">
          Thank you for choosing KitVault, powered by Blueskript Technologies. We appreciate your trust in our digital products and are committed to ensuring a smooth and transparent purchase experience.
        </p>
        <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8">
          Please read this Refund Policy carefully before making a purchase. By completing a transaction on our website, you agree to the terms outlined below.
        </p>

        <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">1. Digital Product Policy</h2>
        <p className="text-sm text-gray-400 mb-4">All KitVault products—including templates, guides, toolkits, and digital downloads—are non-tangible and instantly accessible upon purchase. Once a digital file or bundle has been delivered, accessed, or downloaded, all sales are considered final and non-refundable.</p>
        <p className="text-sm text-gray-400 mb-4">This policy helps us protect the intellectual property of our creators and maintain fair access for all customers.</p>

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
          <li><strong>Technical Issue:</strong> If you were unable to download your product due to a verified technical error on our side (e.g., broken link, corrupted file).</li>
        </ol>
        <p className="text-sm text-gray-400 mb-4">If approved, refunds will be processed to your original payment method within 5–7 business days.</p>
        <p className="text-sm text-gray-400 mb-2">To request a review, you must contact us within 7 days of the transaction and include:</p>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-400 ml-4 mb-4">
          <li>Your order ID</li>
          <li>Registered email address</li>
          <li>A brief explanation of the issue</li>
          <li>Proof of duplicate payment (if applicable)</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">4. Non-Refundable Circumstances</h2>
        <p className="text-sm text-gray-400 mb-2">Refunds will not be provided in the following cases:</p>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-400 ml-4 mb-4">
          <li>You changed your mind after purchase.</li>
          <li>You expected functionality or content not mentioned in the product description.</li>
          <li>You downloaded or accessed the files successfully.</li>
          <li>You purchased from the wrong account or device.</li>
          <li>Misunderstanding of how the product works or is intended to be used.</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">5. Technical Support</h2>
        <p className="text-sm text-gray-400 mb-4">If you face any difficulty accessing or using your files, our support team will assist you promptly. We aim to ensure that every product you purchase functions correctly and meets its description.</p>
        <p className="text-sm text-gray-400 mb-4">📧 Support Email: <strong>docucore7@gmail.com</strong></p>
        <p className="text-sm text-gray-400 mb-4">Our team typically responds within 24–48 business hours.</p>

        <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">6. Policy Updates</h2>
        <p className="text-sm text-gray-400 mb-4">Blueskript Technologies reserves the right to update or modify this refund policy at any time. Any changes will take effect immediately upon posting on the KitVault website. We encourage users to review this page periodically to stay informed.</p>

        <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-yellow-500">7. Agreement</h2>
        <p className="text-sm text-gray-400 mb-4">By purchasing, accessing, or downloading any KitVault product, you acknowledge that you have read, understood, and agreed to this Refund Policy.</p>
        <p className="text-sm text-gray-300 font-semibold mt-6">Thank you for trusting KitVault as your digital business partner. We&apos;re committed to providing high-quality digital resources that help you save time, grow faster, and create with confidence.</p>
      </div>
    </section>
  );
}

function ShippingDeliverySection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black" id="shipping-delivery">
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
  );
}

function TermsOfServiceSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black" id="terms-of-service">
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
  );
}

function StartupVaultLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showRefund, setShowRefund] = useState(false);
  const [showShipping, setShowShipping] = useState(false);
  const [showTOS, setShowTOS] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 59,
    seconds: 0
  });

  const PRODUCT_PRICE = 29900;

  const testimonials = [
    {
      name: "Aarav Sharma",
      imageSrc: "/Layer 3.png",
      rating: 5,
      timeAgo: "15 days ago",
      testimonial: "Bro this saved me so much time i literally run my client work straight from kitvault now."
    },
    {
      name: "Aditya Nair",
      imageSrc: "/Layer 12.png",
      rating: 4,
      timeAgo: "3 days ago",
      testimonial: "I lost one client just because I didn't have a proper invoice now i'm always ready thanks to kitvault."
    },
    {
      name: "Sneha Bansal",
      imageSrc: "/Layer 11.png",
      rating: 3,
      timeAgo: "9 days ago",
      testimonial: "ye pura startup setup ready milta hai inside kitvault no stress no confusion bas plug and start"
    },
    {
      name: "Arjun Chatterjee",
      imageSrc: "/Layer 10.png",
      rating: 5,
      timeAgo: "10 hours ago",
      testimonial: "I'm a freelancer and I hate paperwork, kitvault made it so easy literally drag edit and send"
    },
    {
      name: "Nisha Mehta",
      imageSrc: "/Layer 5.png",
      rating: 4,
      timeAgo: "6 hours ago",
      testimonial: "Used the hr and offer letter templates last week looked so professional even my team was impressed"
    },
    {
      name: "Abhinav Yadav",
      imageSrc: "/Layer 13.png",
      rating: 3,
      timeAgo: "10 days ago",
      testimonial: "Pehle lagta tha system banana boring hai ab samajh aaya yehi growth ka shortcut hai"
    },
    {
      name: "Akash Verma",
      imageSrc: "/Layer 6.png",
      rating: 5,
      timeAgo: "12 days ago",
      testimonial: "I dont say this often but kitvault is a lifesaver. Seriously every founder should try this once."
    },
    {
      name: "Meera Iyer",
      imageSrc: "/Layer 9.png",
      rating: 4,
      timeAgo: "12 hours ago",
      testimonial: "I was searching for a proposal format at 2am ended up buying kitvault best decision ever"
    },
    {
      name: "Rohan Patel",
      imageSrc: "/Layer 8.png",
      rating: 4,
      timeAgo: "4 days ago",
      testimonial: "Honestly didn't expect it to be this good. Templates are clean simple and super useful"
    },
  ];

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  useEffect(() => {
  // Add Google Tag Manager
  const gtmScript = document.createElement('script');
  gtmScript.innerHTML = `
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-W45CFVBP');
  `;
  document.head.appendChild(gtmScript);

  // Add Google Tag Manager 
  const gtmNoscript = document.createElement('noscript');
  gtmNoscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W45CFVBP" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
  document.body.insertBefore(gtmNoscript, document.body.firstChild);

  // Add Google Analytics
  const gtagScript = document.createElement('script');
  gtagScript.async = true;
  gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-WDN393LX4N';
  document.head.appendChild(gtagScript);

  const gtagConfig = document.createElement('script');
  gtagConfig.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-WDN393LX4N');
  `;
  document.head.appendChild(gtagConfig);

  // Add Meta Pixel
  const fbPixelScript = document.createElement('script');
  fbPixelScript.innerHTML = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window,document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1554324105921269'); 
    fbq('track', 'PageView');
    fbq('track', 'Purchase', {value: 0.00, currency: 'USD'});
    fbq('track', 'AddPaymentInfo');
  `;
  document.head.appendChild(fbPixelScript);

  const fbPixelNoscript = document.createElement('noscript');
  fbPixelNoscript.innerHTML = `<img height="1" width="1" src="https://www.facebook.com/tr?id=1554324105921269&ev=PageView&noscript=1"/>`;
  document.body.appendChild(fbPixelNoscript);

  return () => {
    document.head.removeChild(gtmScript);
    document.head.removeChild(gtagScript);
    document.head.removeChild(gtagConfig);
    document.head.removeChild(fbPixelScript);
    document.body.removeChild(fbPixelNoscript);
    document.body.removeChild(gtmNoscript);
  };
}, 
[]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const autoSwipe = setInterval(() => {
      goToNext();
    }, 5000);
    return () => clearInterval(autoSwipe);
  }, [goToNext]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleDownloadClick = () => {
    setShowPaymentForm(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Failed to load payment gateway. Please refresh and try again.');
        setIsProcessing(false);
        return;
      }

      const orderResponse = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          amount: PRODUCT_PRICE,
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'KitVault',
        description: 'Startup Template Vault Access',
        order_id: orderData.orderId,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: '#fbbf24',
        },
        handler: async function (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) {
          try {
            const verifyResponse = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.verified) {
              alert('Payment Successful! Check your email for the access link.');
              setShowPaymentForm(false);
              setFormData({ name: '', email: '', phone: '' });
            } else {
              alert('Payment verification failed. Please contact support.');
            }
          } catch (error) {
            console.error('Verification error:', error);
            alert('Error verifying payment. Please contact support.');
          }
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
      setIsProcessing(false);

    } catch (error) {
      console.error('Payment error:', error);
      alert('Failed to initiate payment. Please try again.');
      setIsProcessing(false);
    }
  };

  if (showShipping) {
    return (
      <div className="min-h-screen bg-black text-white">
        <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-40 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button onClick={() => setShowShipping(false)} className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400">
                <span>← Back to Home</span>
              </button>
            </div>
          </div>
        </nav>
        <div className="pt-16">
          <ShippingDeliverySection />
        </div>
      </div>
    );
  }

  if (showTOS) {
    return (
      <div className="min-h-screen bg-black text-white">
        <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-40 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button onClick={() => setShowTOS(false)} className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400">
                <span>← Back to Home</span>
              </button>
            </div>
          </div>
        </nav>
        <div className="pt-16">
          <TermsOfServiceSection />
        </div>
      </div>
    );
  }

  if (showTerms) {
    return (
      <div className="min-h-screen bg-black text-white">
        <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-40 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button onClick={() => setShowTerms(false)} className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400">
                <span>← Back to Home</span>
              </button>
            </div>
          </div>
        </nav>
        <div className="pt-16">
          <TermsPrivacySection />
        </div>
      </div>
    );
  }

  if (showRefund) {
    return (
      <div className="min-h-screen bg-black text-white">
        <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-40 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button onClick={() => setShowRefund(false)} className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400">
                <span>← Back to Home</span>
              </button>
            </div>
          </div>
        </nav>
        <div className="pt-16">
          <RefundPolicySection />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed top-0 w-full bg-gradient-to-r from-yellow-400 to-yellow-300 z-50 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-4 text-black font-bold text-xs sm:text-sm">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Limited Time Offer - Ends In:</span>
            <div className="flex gap-1 sm:gap-2">
              <span>{String(timeLeft.hours).padStart(2, '0')}</span>
              <span>:</span>
              <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span>:</span>
              <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-black font-bold">
            <span className="line-through text-xs sm:text-sm">₹999</span>
            <span className="text-xl sm:text-2xl">₹299</span>
            <span className="bg-black text-yellow-300 px-2 py-1 rounded text-xs font-bold">70% OFF</span>
          </div>
        </div>
      </div>

      <nav className="fixed top-16 sm:top-12 w-full bg-black/90 backdrop-blur-md z-40 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center gap-4">
              <img src="/logo.png" alt="Logo" className="w-20 h-20 sm:w-28 sm:h-28 object-contain" />
            </div>
            <button
              onClick={handleDownloadClick}
              className="bg-yellow-500 text-black px-4 sm:px-8 py-2 sm:py-3 rounded-full font-bold hover:bg-yellow-400 transition text-xs sm:text-sm uppercase tracking-wider"
            >
              Download Now
            </button>
          </div>
        </div>
      </nav>

      <section className="pt-32 sm:pt-40 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight">
                1,000+ Ready-to-Use<br />Templates for<br />Startups &<br />Freelancers
              </h1>
              <p className="text-lg sm:text-xl text-gray-400 mb-8">
                Save weeks of work with plug-and-play templates for marketing, finance, HR, ops, sales, and legal.
              </p>
              <button
                onClick={handleDownloadClick}
                className="bg-yellow-500 text-black px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-yellow-400 transition mb-6 uppercase tracking-wider w-full sm:w-auto"
              >
                Download Now
              </button>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span className="bg-zinc-900 px-4 py-2 rounded-full text-xs border border-zinc-800">Instant download</span>
                <span className="bg-zinc-900 px-4 py-2 rounded-full text-xs border border-zinc-800">India-ready</span>
                <span className="bg-zinc-900 px-4 py-2 rounded-full text-xs border border-zinc-800">Beginner-friendly</span>
                <span className="bg-zinc-900 px-4 py-2 rounded-full text-xs border border-zinc-800">Lifetime updates</span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/qqHfR_qtYCQ"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                >
                </iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-10">Built for people who want to start, and move fast</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-gray-800 hover:border-yellow-500 transition group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform bg-gradient-to-br from-yellow-400 to-yellow-600 bg-clip-text text-transparent">🚀</div>
              <h3 className="text-lg font-bold mb-2">New founders who do not know where to begin</h3>
              <p className="text-gray-400 text-sm">Skip the confusion. Get 1,000+ ready-to-use templates that show you exactly what to do, step by step.</p>
            </div>
            <div className="bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-gray-800 hover:border-yellow-500 transition group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform bg-gradient-to-br from-yellow-400 to-yellow-600 bg-clip-text text-transparent">⚡</div>
              <h3 className="text-lg font-bold mb-2">Solo builders who want done-for-you docs</h3>
              <p className="text-gray-400 text-sm">Save weeks of work with plug-and-play sheets, contracts, and brand kits you can use right away.</p>
            </div>
            <div className="bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-gray-800 hover:border-yellow-500 transition group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform bg-gradient-to-br from-yellow-400 to-yellow-600 bg-clip-text text-transparent">👥</div>
              <h3 className="text-lg font-bold mb-2">Small teams that need proven formats</h3>
              <p className="text-gray-400 text-sm">Stop starting from scratch. Use industry-tested frameworks built by founders, marketers, and operators.</p>
            </div>
            <div className="bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-gray-800 hover:border-yellow-500 transition group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform bg-gradient-to-br from-yellow-400 to-yellow-600 bg-clip-text text-transparent">📊</div>
              <h3 className="text-lg font-bold mb-2">Agencies & startups that want business systems</h3>
              <p className="text-gray-400 text-sm">From client proposals to project trackers — everything you need to run operations smoothly.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image src="/startupgrowthbundle.jpg" alt="Startup Growth Bundle" width={200} height={200} className="w-full max-w-md mx-auto h-auto rounded-3xl" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-6">The Ultimate Startup Toolkit</h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <span className="text-lg">1,000+ editable templates</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <span className="text-lg">Finance, HR, marketing, and legal docs</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <span className="text-lg">Compatible with Notion, Google Sheets, Canva</span>
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button onClick={() => setShowModal(true)} className="bg-zinc-900 text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition border border-zinc-800 w-full sm:w-auto">View More Details</button>
                <button
                  onClick={handleDownloadClick}
                  className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-400 transition w-full sm:w-auto"
                >
                  Download Now
                </button>
              </div>
              <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-2 border-yellow-500 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Clock className="w-7 h-7 text-yellow-500" />
                    <div>
                      <p className="text-xl font-black text-white">Limited Time Offer</p>
                      <p className="text-sm text-gray-300">Instant Download!</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline gap-3">
                      <span className="text-2xl font-bold text-gray-400 line-through">₹999</span>
                      <span className="text-5xl font-black text-yellow-500">₹299</span>
                    </div>
                    <div className="bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-black mt-2 inline-block">SAVE 70%</div>
                  </div>
                </div>
                <div className="bg-black/30 rounded-xl p-4 backdrop-blur-sm">
                  <p className="text-center text-xs sm:text-sm text-gray-300 mb-3 font-semibold">Offer expires in:</p>
                  <div className="flex gap-2 sm:gap-4 justify-center">
                    <div className="text-center bg-zinc-900/50 rounded-lg px-3 sm:px-4 py-2 sm:py-3 min-w-[60px] sm:min-w-[80px]">
                      <div className="text-2xl sm:text-4xl font-black text-yellow-500">{String(timeLeft.hours).padStart(2, '0')}</div>
                      <div className="text-xs text-gray-400 uppercase mt-1">Hours</div>
                    </div>
                    <div className="text-2xl sm:text-4xl font-black text-yellow-500 flex items-center">:</div>
                    <div className="text-center bg-zinc-900/50 rounded-lg px-3 sm:px-4 py-2 sm:py-3 min-w-[60px] sm:min-w-[80px]">
                      <div className="text-2xl sm:text-4xl font-black text-yellow-500">{String(timeLeft.minutes).padStart(2, '0')}</div>
                      <div className="text-xs text-gray-400 uppercase mt-1">Minutes</div>
                    </div>
                    <div className="text-2xl sm:text-4xl font-black text-yellow-500 flex items-center">:</div>
                    <div className="text-center bg-zinc-900/50 rounded-lg px-3 sm:px-4 py-2 sm:py-3 min-w-[60px] sm:min-w-[80px]">
                      <div className="text-2xl sm:text-4xl font-black text-yellow-500">{String(timeLeft.seconds).padStart(2, '0')}</div>
                      <div className="text-xs text-gray-400 uppercase mt-1">Seconds</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16">Simple 4-Step Flow</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-8 mb-6 border border-zinc-800 hover:border-yellow-500 transition group">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Choose your bundle</h3>
              <p className="text-gray-400 text-sm">Growth or Growth Pro</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-8 mb-6 border border-zinc-800 hover:border-yellow-500 transition group">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Checkout</h3>
              <p className="text-gray-400 text-sm">Secure payment via Razorpay</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-8 mb-6 border border-zinc-800 hover:border-yellow-500 transition group">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Instant access</h3>
              <p className="text-gray-400 text-sm">Download link on thank-you page + email</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-8 mb-6 border border-zinc-800 hover:border-yellow-500 transition group">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Customize & ship</h3>
              <p className="text-gray-400 text-sm">Edit, share with your team, execute</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center mb-6">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 sm:border-4 border-black flex items-center justify-center overflow-hidden">
                  <img src="/Layer 13.png" alt="Trusted founder 1" className="object-cover w-full h-full" />
                </div>
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 border-2 sm:border-4 border-black flex items-center justify-center overflow-hidden">
                  <img src="/Layer 8.png" alt="Trusted founder 2" className="object-cover w-full h-full" />
                </div>
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-yellow-600 to-yellow-800 border-2 sm:border-4 border-black flex items-center justify-center overflow-hidden">
                  <img src="/Layer 12.png" alt="Trusted founder 3" className="object-cover w-full h-full" />
                </div>
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-2">Trusted by <span className="text-yellow-500">1000+</span> Startup Founders</h2>
            <p className="text-gray-400 text-base sm:text-lg">Real results from real people</p>
          </div>

          <div className="relative max-w-4xl mx-auto z-10">
            <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 md:p-12 text-center border border-zinc-800 mx-4 sm:mx-0">
              <div className="flex flex-col items-center gap-4 mb-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-3 sm:border-4 border-yellow-500 flex-shrink-0">
                  <img src={currentTestimonial.imageSrc} alt={`Profile picture of ${currentTestimonial.name}`} className="object-cover w-full h-full" />
                </div>
                <div className="text-center flex-grow">
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-1 leading-tight">{currentTestimonial.name}</h3>
                  <div className="flex items-center justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 ${i < currentTestimonial.rating ? 'text-yellow-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-gray-500 text-xs sm:text-sm ml-1 sm:ml-2">{currentTestimonial.timeAgo}</span>
                  </div>
                </div>
              </div>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-medium text-gray-200 leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8">
                {currentTestimonial.testimonial}
              </p>

              <div className="flex justify-center gap-2 mt-4">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${idx === currentIndex ? 'bg-yellow-500' : 'bg-zinc-700 hover:bg-zinc-600'}`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  ></button>
                ))}
              </div>
            </div>
          </div>

          <button onClick={goToPrevious} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-zinc-800 text-white p-2 sm:p-3 rounded-full shadow-lg hover:bg-zinc-700 transition-colors z-20 hidden sm:block" aria-label="Previous testimonial">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={goToNext} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-zinc-800 text-white p-2 sm:p-3 rounded-full shadow-lg hover:bg-zinc-700 transition-colors z-20 hidden sm:block" aria-label="Next testimonial">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What exactly is the Startup Template Vault?", a: `It is an all-in-one library of 1,000+ editable templates covering every part of your business — finance, marketing, HR, sales, and operations. Everything is plug-and-play, designed to save you weeks of setup time.` },
              { q: "Are the templates editable?", a: `Yes. Every file is 100% editable — you can customize names, branding, numbers, and workflows directly in Notion, Google Sheets, Docs, or Canva.` },
              { q: "Do I need any special software to use it?", a: `No. All templates are compatible with free tools like Notion, Google Workspace, and Canva — so you can start right away without buying extra software.` },
              { q: "Can I use these templates for my clients or agency projects?", a: `Absolutely. You can use them internally for your business or to deliver work for clients, as long as you do not resell or redistribute the templates as your own product.` },
              { q: "Is this only for Indian founders?", a: `No. The vault is built for global founders — everything inside is business-ready anywhere, with India-specific formats just included as a bonus.` },
              { q: "How do I get access after purchase?", a: `Once you complete your purchase, you will instantly receive an access link via email. No waiting — open, duplicate, and start using your templates within minutes.` },
              { q: "Will I get updates or new templates later?", a: `Yes. We periodically add new templates and improvements — and everyone who has purchased gets free lifetime access to all future updates.` }
            ].map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-zinc-900 to-black rounded-xl border border-zinc-800 overflow-hidden">
                <button onClick={() => toggleFaq(index)} className="w-full p-6 text-left flex justify-between items-center hover:bg-zinc-800 transition">
                  <span className="font-bold text-lg pr-4">{faq.q}</span>
                  <span className="text-yellow-500 text-2xl">{openFaq === index ? '−' : '+'}</span>
                </button>
                {openFaq === index && (<div className="px-6 pb-6 text-gray-400">{faq.a}</div>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-black border-t border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="flex items-center gap-4">
              <img src="/logo.png" alt="Logo" className="w-28 h-28 object-contain" />
            </div>
            <div className="flex flex-wrap gap-4 sm:gap-6 text-sm text-gray-400 justify-center">
              <button onClick={() => setShowTerms(true)} className="hover:text-white transition">Privacy Policy</button>
              <button onClick={() => setShowRefund(true)} className="hover:text-white transition">Refund Policy</button>
              <button onClick={() => setShowShipping(true)} className="hover:text-white transition">Shipping & Delivery</button>
              <button onClick={() => setShowTOS(true)} className="hover:text-white transition">Terms of Service</button>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500">
            <p className="mb-2">Not financial or legal advice. Consult a professional where needed.</p>
            <p className="mb-2">Powered by Bluescript Technologies.</p>
          </div>
        </div>
      </footer>

      {showPaymentForm && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl max-w-md w-full border border-yellow-500">
            <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-6 flex justify-between items-center rounded-t-3xl">
              <h3 className="text-2xl font-black">Complete Your Purchase</h3>
              <button
                onClick={() => setShowPaymentForm(false)}
                className="w-10 h-10 bg-zinc-800 hover:bg-zinc-700 rounded-full flex items-center justify-center transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handlePayment} className="p-8 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold mb-2">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-500 text-white"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold mb-2">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-500 text-white"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-bold mb-2">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                  required
                  pattern="[0-9]{10}"
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-500 text-white"
                  placeholder="10-digit mobile number"
                />
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold">Total Amount:</span>
                  <span className="text-2xl font-black text-yellow-500">₹299</span>
                </div>
                <p className="text-xs text-gray-400">Secure payment powered by Razorpay</p>
              </div>
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-yellow-500 text-black px-8 py-4 rounded-full font-black text-lg hover:bg-yellow-400 transition disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
              >
                {isProcessing ? 'Processing...' : 'Pay ₹299 Now'}
              </button>
              <p className="text-xs text-center text-gray-500">
                By continuing, you agree to our Terms & Privacy Policy
              </p>
            </form>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-zinc-800">
            <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-6 flex justify-between items-center">
              <h3 className="text-2xl font-black">What&apos;s Inside The Startup Template Vault 🚀</h3>
              <button onClick={() => setShowModal(false)} className="w-10 h-10 bg-zinc-800 hover:bg-zinc-700 rounded-full flex items-center justify-center transition"><X className="w-6 h-6" /></button>
            </div>
            <div className="p-8 space-y-8">
              <div><h4 className="text-xl font-bold mb-4 text-yellow-500">Finance &amp; Accounts</h4><ul className="space-y-2 text-gray-400"><li>• GST-ready invoice, quote &amp; purchase order templates</li><li>• Profit &amp; loss, cash-flow, and runway tracker</li><li>• Expense policy and reimbursement forms</li></ul></div>
              <div><h4 className="text-xl font-bold mb-4 text-yellow-500">Marketing &amp; Growth</h4><ul className="space-y-2 text-gray-400"><li>• 90-day content calendar and reel script frameworks</li><li>• Ad briefs, media plans, and campaign report templates</li><li>• Landing page copy blocks and offer sheet formats</li></ul></div>
              <div><h4 className="text-xl font-bold mb-4 text-yellow-500">HR &amp; People Ops</h4><ul className="space-y-2 text-gray-400"><li>• Offer letter, appointment letter, and NDA templates</li><li>• Leave policy, attendance tracker, and payroll sheet</li><li>• Performance review, KPI &amp; KRA tracking sheets</li></ul></div>
              <div><h4 className="text-xl font-bold mb-4 text-yellow-500">Sales &amp; CRM</h4><ul className="space-y-2 text-gray-400"><li>• Discovery call script and client proposal deck</li><li>• Pipeline tracker and follow-up cadence sheets</li><li>• Pricing calculator and discount approval note</li></ul></div>
              <div><h4 className="text-xl font-bold mb-4 text-yellow-500">Operations &amp; Project Management</h4><ul className="space-y-2 text-gray-400"><li>• SOP templates, task matrices, and RACI chart</li><li>• Sprint board, QA checklist, and handover doc</li><li>• Vendor onboarding &amp; assessment forms</li></ul></div>
              <div><h4 className="text-xl font-bold mb-4 text-yellow-500">Legal &amp; Compliance (Lightweight)</h4><ul className="space-y-2 text-gray-400"><li>• NDA, NCA, and basic service agreement</li><li>• Privacy policy starter and website terms baseline</li><li>• Incident register and data request log</li></ul></div>
              <div><h4 className="text-xl font-bold mb-4 text-yellow-500">Product &amp; Research</h4><ul className="space-y-2 text-gray-400"><li>• PRD, roadmap, and feature brief templates</li><li>• UX research plan and interview note sheets</li><li>• Bug log and release note tracker</li></ul></div>

              <div className="pt-6">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setShowPaymentForm(true);
                  }}
                  className="w-full bg-yellow-500 text-black px-12 py-5 rounded-full font-black text-lg hover:bg-yellow-400 transition uppercase tracking-wider"
                >
                  Instant Download Now
                </button>
                <p className="text-center text-sm text-gray-500 mt-3">Lifetime Access | Save 70% Today</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return <StartupVaultLanding />;
}