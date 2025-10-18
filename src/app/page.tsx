"use client";
import React, { useState, useEffect } from 'react';
import { CheckCircle, X, Clock } from 'lucide-react';

// ============================================================
// COMPONENT 1: Main Landing Page
// ============================================================
function StartupVaultLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 59,
    seconds: 0
  });

  const testimonials = [
    {
      name: "Aarav Sharma",
      imageSrc: "/Layer 3.png",
      rating: 5,
      timeAgo: "15 days ago",
      testimonial: `Bro this saved me so much time i literally run my client work straight from kitvault now.`
    },
    {
      name: "Aditya Nair",
      imageSrc: "/Layer 12.png",
      rating: 5,
      timeAgo: "3 days ago",
      testimonial: `I lost one client just because I didn't have a proper invoice now i'm always ready thanks to kitvault.`
    },
    {
      name: "Sneha Bansal",
      imageSrc: "/Layer 11.png",
      rating: 5,
      timeAgo: "9 days ago",
      testimonial: `ye pura startup setup ready milta hai inside kitvault no stress no confusion bas plug and start`
    },
    {
      name: "Arjun Chatterjee",
      imageSrc: "/Layer 10.png",
      rating: 5,
      timeAgo: "10 hours ago",
      testimonial: `I'm a freelancer and I hate paperwork, kitvault made it so easy literally drag edit and send`
    },
    {
      name: "Nisha Mehta",
      imageSrc: "/Layer 5.png",
      rating: 5,
      timeAgo: "6 hours ago",
      testimonial: `Used the hr and offer letter templates last week looked so professional even my team was impressed`
    },
    {
      name: "Abhinav Yadav",
      imageSrc: "/Layer 13.png",
      rating: 5,
      timeAgo: "10 days ago",
      testimonial: `Pehle lagta tha system banana boring hai ab samajh aaya yehi growth ka shortcut hai`
    },
    {
      name: "Akash Verma",
      imageSrc: "/Layer 6.png",
      rating: 5,
      timeAgo: "12 days ago",
      testimonial: `I dont say this often but kitvault is a lifesaver. Seriously every founder should try this once.`
    },
    {
      name: "Meera Iyer",
      imageSrc: "/Layer 9.png",
      rating: 5,
      timeAgo: "12 hours ago",
      testimonial: `I was searching for a proposal format at 2am ended up buying kitvault best decision ever`
    },
    {
      name: "Rohan Patel",
      imageSrc: "/Layer 8.png",
      rating: 5,
      timeAgo: "4 days ago",
      testimonial: `Honestly didn't expect it to be this good. Templates are clean simple and super useful`
    },
  ];

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentTestimonial = testimonials[currentIndex];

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
    }, 5000); // Auto-advance every 5 seconds
    return () => clearInterval(autoSwipe);
  }, [currentIndex]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const StarIcon = ({ isFilled }: { isFilled: boolean }) => (
    <svg className={`w-6 h-6 ${isFilled ? 'text-yellow-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Timer Banner */}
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

      {/* Navigation */}
      <nav className="fixed top-16 sm:top-12 w-full bg-black/90 backdrop-blur-md z-40 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center gap-4">
              <img src="/logo.png" alt="Logo" className="w-20 h-20 sm:w-28 sm:h-28 object-contain" />
            </div>
            <button className="bg-yellow-500 text-black px-4 sm:px-8 py-2 sm:py-3 rounded-full font-bold hover:bg-yellow-400 transition text-xs sm:text-sm uppercase tracking-wider">
              Download Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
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
              <button className="bg-yellow-500 text-black px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-yellow-400 transition mb-6 uppercase tracking-wider w-full sm:w-auto">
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

      {/* Who is this for? */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12">Built for people who want to start, and move fast</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-zinc-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-yellow-500 transition group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🚀</div>
              <h3 className="text-xl font-bold mb-3">New founders who do not know where to begin</h3>
              <p className="text-gray-400">Skip the confusion. Get 1,000+ ready-to-use templates that show you exactly what to do, step by step.</p>
            </div>
            <div className="bg-gradient-to-br from-zinc-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-yellow-500 transition group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">⚡</div>
              <h3 className="text-xl font-bold mb-3">Solo builders who want done-for-you docs</h3>
              <p className="text-gray-400">Save weeks of work with plug-and-play sheets, contracts, and brand kits you can use right away.</p>
            </div>
            <div className="bg-gradient-to-br from-zinc-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-yellow-500 transition group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">👥</div>
              <h3 className="text-xl font-bold mb-3">Small teams that need proven formats, not blank pages</h3>
              <p className="text-gray-400">Stop starting from scratch. Use industry-tested frameworks built by founders, marketers, and operators.</p>
            </div>
            <div className="bg-gradient-to-br from-zinc-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-yellow-500 transition group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">📊</div>
              <h3 className="text-xl font-bold mb-3">Agencies & startups that want ready-to-use business systems</h3>
              <p className="text-gray-400">From client proposals to project trackers — everything you need to run operations smoothly, built and formatted for instant use.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img src="/startupgrowthbundle.jpg" alt="Startup Growth Bundle" className="w-full h-auto rounded-3xl" />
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
                <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-400 transition w-full sm:w-auto">Download Now</button>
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

      {/* Step Flow */}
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

      {/* Testimonials */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center mb-6">
              <div className="flex -space-x-4">

                {/* --- AMENDED CIRCLE 1 --- */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 sm:border-4 border-black flex items-center justify-center overflow-hidden">
                  <img
                    src="/Layer 13.png" 
                    alt="Trusted founder 1"
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* --- AMENDED CIRCLE 2 --- */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 border-2 sm:border-4 border-black flex items-center justify-center overflow-hidden">
                  <img
                    src="/Layer 8.png" 
                    alt="Trusted founder 2"
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* --- AMENDED CIRCLE 3 --- */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-yellow-600 to-yellow-800 border-2 sm:border-4 border-black flex items-center justify-center overflow-hidden">
                  <img
                    src="/Layer 12.png" 
                    alt="Trusted founder 3"
                    className="object-cover w-full h-full"
                  />
                </div>

              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-2">Trusted by <span className="text-yellow-500">3000+</span> Startup Founders</h2>
            <p className="text-gray-400 text-base sm:text-lg">Real results from real people</p>
          </div>

          <div className="relative max-w-4xl mx-auto z-10">
            <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 md:p-12 text-center border border-zinc-800 mx-4 sm:mx-0">

              <div className="flex flex-col items-center gap-4 mb-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-3 sm:border-4 border-yellow-500 flex-shrink-0">
                  <img
                    src={currentTestimonial.imageSrc}
                    alt={`Profile picture of ${currentTestimonial.name}`}
                    className="object-cover w-full h-full"
                  />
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
                &quot;{currentTestimonial.testimonial}&quot;
              </p>

              <div className="flex justify-center gap-2 mt-4">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${idx === currentIndex ? 'bg-yellow-500' : 'bg-zinc-700 hover:bg-zinc-600'
                      }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  ></button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-zinc-800 text-white p-2 sm:p-3 rounded-full shadow-lg hover:bg-zinc-700 transition-colors z-20 hidden sm:block"
            aria-label="Previous testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-zinc-800 text-white p-2 sm:p-3 rounded-full shadow-lg hover:bg-zinc-700 transition-colors z-20 hidden sm:block"
            aria-label="Next testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </section>

      {/* FAQ */}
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

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-black border-t border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="flex items-center gap-4">
              <img src="/logo.png" alt="Logo" className="w-28 h-28 object-contain" />
            </div>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="/terms-privacy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Terms & Privacy</a>
              <a href="#" className="hover:text-white transition">Refund</a>
              <a href="mailto:support@startupvault.com" className="hover:text-white transition">Contact</a>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500">
            <p className="mb-2">Not financial or legal advice. Consult a professional where needed.</p>
            <p>Contact: support@startupvault.com</p>
          </div>
        </div>
      </footer>

      {/* Modal */}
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
                <a href="YOUR_PAYMENT_GATEWAY_URL" target="_blank" rel="noopener noreferrer" className="block w-full">
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full bg-yellow-500 text-black px-12 py-5 rounded-full font-black text-lg hover:bg-yellow-400 transition uppercase tracking-wider"
                  >
                    Instant Download Now (Only ₹299)
                  </button>
                </a>
                <p className="text-center text-sm text-gray-500 mt-3">Lifetime Access | Save 70% Today</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// COMPONENT 2: Terms & Privacy Page
// ============================================================
function TermsPrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-yellow-500 mb-2">Privacy Policy & Copyright Policy</h1>
        <p className="text-sm text-gray-400 mb-10">Effective Date: 1st July 2025</p>

        <p className="text-gray-300 mb-8">
          Welcome to **KitVault**, offering ready-to-use business templates, resources, and educational materials for startups, entrepreneurs, and freelancers. Your privacy and trust are extremely important to us. This policy explains how we collect, use, store, and protect your personal information and how we handle copyright compliance related to our digital products.
        </p>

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
        <p className="text-gray-400 mb-4">We may receive limited information from: Payment gateways (e.g., Razorpay, Stripe, PayPal). Analytics and marketing partners like Meta, Google Analytics, and others.</p>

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
        <p className="text-gray-400 font-semibold mb-4">We do not sell or rent your personal information to any third party.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">3. Cookies and Tracking</h2>
        <p className="text-gray-400 mb-4">KitVault uses cookies to: Keep you logged in and remember preferences. Track website performance and traffic analytics. Personalize content and product recommendations. You may disable cookies in your browser settings; however, some site features may not function properly.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">4. Payment and Data Security</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-4 mb-4">
          <li>All transactions are securely processed by trusted gateways such as Razorpay, Stripe, or PayPal.</li>
          <li>We do not store or access your credit/debit card, UPI, or banking information.</li>
          <li>These payment providers comply with PCI-DSS (Payment Card Industry Data Security Standard) for maximum safety.</li>
          <li>Our site uses SSL encryption and standard security protocols to protect your information from unauthorized access or misuse.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">5. Third-Party Services</h2>
        <p className="text-gray-400 mb-2">Our website may contain links or integrations with third-party tools or websites. Please note:</p>
        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-4 mb-4">
          <li>Once you leave our site or are redirected elsewhere, this Privacy Policy no longer applies.</li>
          <li>We encourage you to review the privacy policies of those external platforms.</li>
        </ul>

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

        <h2 className="text-2xl font-bold mt-8 mb-4">7. DMCA Compliance</h2>
        <p className="text-gray-400 mb-2">In accordance with the Digital Millennium Copyright Act (DMCA) and international copyright laws, KitVault responds promptly to valid takedown requests.</p>
        <p className="text-gray-400 mb-4">To file a DMCA claim, please include: Your full name and contact details. The URL and description of the content in question. Proof of ownership or authorization. Upon verification, the content will be reviewed and removed or restricted within a reasonable timeframe.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">8. Your Rights</h2>
        <p className="text-gray-400 mb-4">You have the right to: Access or review your personal information. Request correction or deletion of your data. Withdraw consent for promotional emails at any time. To exercise these rights, contact **docucore7@gmail.com**.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">9. Data Retention</h2>
        <p className="text-gray-400 mb-4">We retain your personal data only as long as necessary to: Complete transactions and provide support. Comply with legal, tax, and accounting obligations. After that, your data is securely deleted or anonymized.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">10. Age of Consent</h2>
        <p className="text-gray-400 mb-4">By using this site, you confirm that you are at least the age of majority in your country of residence or have given consent for your minor dependents to use this site.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">11. Policy Updates</h2>
        <p className="text-gray-400 mb-4">We may update this Privacy Policy from time to time. Updates take effect immediately upon posting, and the revised date will appear at the top of this page. Significant changes will be announced on our website or via email notification.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">12. Contact Us</h2>
        <p className="text-gray-400 mb-2">For questions, concerns, or privacy-related requests, please contact:</p>
        <p className="text-gray-300 font-semibold">KitVault<br />
          Operated by Blueskript Technologies<br />
          📧 docucore7@gmail.com</p>

        <p className="text-gray-400 mt-8">Thank you for trusting KitVault. We&apos;re committed to protecting your data, respecting intellectual property, and building a transparent, safe, and valuable digital experience for all our users.</p>
      </div>
    </div>
  );
}

// ============================================================
// COMPONENT 3: Pricing Section
// ============================================================
function PricingSection() {
  const price_growth = '4,999';
  const price_pro = '8,999';
  const RAZORPAY_LINK_GROWTH = '#growth-checkout';
  const RAZORPAY_LINK_PRO = '#pro-checkout';

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gray-400 uppercase text-sm tracking-wider mb-2">
            GST included where applicable • Instant digital delivery
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase">
            Choose Your Vault
          </h2>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
          {/* Growth (Starter) Card */}
          <div className="bg-zinc-900 text-white rounded-3xl p-8 md:p-10 border-2 border-zinc-900 transition duration-300 hover:border-red-600">
            <h3 className="text-2xl font-black mb-1">Growth (Starter)</h3>
            <p className="text-red-500 uppercase text-xs font-bold mb-6">Start Here</p>

            <div className="mb-8">
              <div className="text-5xl font-black mb-1">₹{price_growth}</div>
              <p className="text-gray-400">one-time payment</p>
            </div>

            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span className="font-semibold">Full Library Access (1,000+ templates)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span>Finance, Marketing, HR, Legal, & Ops</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span>India-ready formats + Quick-Start Notes</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span>Lifetime Updates</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>~ Advanced Kits (Ads, Investor, etc.)</span>
              </li>
            </ul>

            <a
              href={RAZORPAY_LINK_GROWTH}
              className="w-full block text-center bg-red-600 text-white py-4 rounded-full font-bold text-lg hover:bg-red-700 transition uppercase tracking-wider"
            >
              Get Growth &rarr;
            </a>
          </div>

          {/* Growth Pro Card */}
          <div className="bg-red-950/50 text-white rounded-3xl p-8 md:p-10 border-2 border-red-600 shadow-2xl shadow-red-900/50 relative">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-red-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider transform rotate-3">
              Recommended
            </div>

            <h3 className="text-2xl font-black mb-1">Growth Pro</h3>
            <p className="text-red-500 uppercase text-xs font-bold mb-6">Go Faster, Automate More</p>

            <div className="mb-8">
              <div className="text-5xl font-black mb-1">₹{price_pro}</div>
              <p className="text-gray-400">one-time payment</p>
            </div>

            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="font-semibold">Everything in Growth</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="font-semibold">Advanced Kits (Ads, Email, Investor, Hiring OS)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>Notion Dashboards + Automation Mini-Packs</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>Priority Updates (New drops first)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>Licensing for Agencies/Multiple Brands</span>
              </li>
            </ul>

            <a
              href={RAZORPAY_LINK_PRO}
              className="w-full block text-center bg-white text-red-600 py-4 rounded-full font-black text-lg hover:bg-gray-200 transition uppercase tracking-wider"
            >
              Get Growth Pro &rarr;
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-16">
          No physical items • Digital download only • Prices in INR
        </p>
      </div>
    </section>
  );
}

// ============================================================
// MAIN EXPORT: Default Page Component
// ============================================================
export default function Page() {
  return <StartupVaultLanding />;
}