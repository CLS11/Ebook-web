"use client";
import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-40 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-4">
              <Image src="/logo.png" alt="KitVault Logo" width={112} height={112} className="w-20 h-20 sm:w-28 sm:h-28 object-contain" />
            </Link>
            <Link
              href="/"
              className="text-yellow-500 hover:text-yellow-400 font-semibold transition"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Contact Section */}
      <section className="pt-32 sm:pt-40 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6">
              Get in Touch
            </h1>
            <p className="text-lg sm:text-xl text-gray-400">
              Have questions? We&apos;re here to help you get started with KitVault
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Email Card */}
            <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-8 border border-zinc-800 hover:border-yellow-500 transition group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-3">Email Us</h3>
              <p className="text-gray-400 text-center mb-4 text-sm">
                Send us an email and we&apos;ll get back to you within 24 hours
              </p>
              <a
                href="mailto:kitvault.05@gmail.com"
                className="block text-center text-yellow-500 hover:text-yellow-400 font-semibold text-lg transition"
              >
                kitvault.05@gmail.com
              </a>
            </div>

            {/* Phone Card */}
            <div className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-8 border border-zinc-800 hover:border-yellow-500 transition group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-3">Call Us</h3>
              <p className="text-gray-400 text-center mb-4 text-sm">
                Speak directly with our support team
              </p>
              <a
                href="tel:+917385557169"
                className="block text-center text-yellow-500 hover:text-yellow-400 font-semibold text-lg transition"
              >
                +91 7385557169
              </a>
            </div>
          </div>

          {/* Support Info */}
          <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-2 border-yellow-500 rounded-3xl p-8 text-center">
            <MessageCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Whether you have questions about templates, need support with your purchase, or want to know more about KitVault, we&apos;re here to assist you every step of the way.
            </p>
            <div className="flex flex-wrap gap-4 justify-center text-sm text-gray-400">
              <span className="bg-zinc-900/50 px-4 py-2 rounded-full">📧 Email Support</span>
              <span className="bg-zinc-900/50 px-4 py-2 rounded-full">📞 Phone Support</span>
              <span className="bg-zinc-900/50 px-4 py-2 rounded-full">⚡ Quick Response</span>
            </div>
          </div>

          {/* FAQ Link */}
          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">
              Looking for quick answers? Check out our FAQ section
            </p>
            <Link
              href="/#faq"
              className="inline-block bg-zinc-900 text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition border border-zinc-800"
            >
              View FAQs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}