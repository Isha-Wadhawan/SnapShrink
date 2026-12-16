import React, { useState, useEffect } from 'react';
import { ShieldCheck, Mail, CheckCircle2, Cpu, Lock, Globe } from 'lucide-react';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — SnapShrink';
  }, []);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6 text-slate-700 leading-relaxed">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600">About SnapShrink</span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
          Fast, Private File Compression Built for Everyone
        </h1>
      </div>

      <p>
        <strong>SnapShrink</strong> was created to solve a simple everyday frustration: students, job applicants, and professionals frequently need to shrink PDFs, passport photos, and signatures to strict KB limits (like 20KB, 50KB, or 100KB) for online portals—yet most online tools force you to upload sensitive personal documents to remote servers, impose daily limits, or add watermarks.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
          <Lock className="w-5 h-5 text-emerald-600 mb-2" />
          <h2 className="font-bold text-sm text-slate-900">100% Client-Side</h2>
          <p className="text-xs text-slate-600 mt-1">
            Files are processed directly inside your browser memory using HTML5 Canvas and Web Workers.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
          <Cpu className="w-5 h-5 text-orange-600 mb-2" />
          <h2 className="font-bold text-sm text-slate-900">Zero Upload Wait</h2>
          <p className="text-xs text-slate-600 mt-1">
            No waiting for slow server uploads or downloads—compression happens instantaneously on your device.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
          <Globe className="w-5 h-5 text-rose-600 mb-2" />
          <h2 className="font-bold text-sm text-slate-900">Free & Accessible</h2>
          <p className="text-xs text-slate-600 mt-1">
            21 specialized presets tailored for competitive exam forms, KYC uploads, and daily web workflows.
          </p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-slate-900 pt-2">How Our Technology Works</h2>
      <p>
        Unlike legacy cloud compressors that transmit your Aadhaar card, mark sheets, or personal photographs across the internet, SnapShrink leverages modern browser APIs (including Web Workers, PDF.js, and PDF-Lib) to perform quantization and resizing locally. When you close your browser tab, all temporary object URLs are automatically released.
      </p>
    </div>
  );
}

export function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — SnapShrink';
  }, []);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-5 text-sm text-slate-700 leading-relaxed">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Last Updated: November 2026</span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Privacy Policy</h1>
      </div>

      <p>
        At <strong>SnapShrink</strong>, your privacy is our foundational architectural principle. This Privacy Policy explains how information is handled when you visit and use our website.
      </p>

      <h2 className="text-lg font-bold text-slate-900 pt-2">1. Zero Server File Storage (Local Browser Processing)</h2>
      <p>
        All image, PDF, and media files you select in SnapShrink are processed <strong>100% locally inside your web browser</strong>. We do not upload, transmit, store, view, or retain copies of your files on any external server or cloud database.
      </p>

      <h2 className="text-lg font-bold text-slate-900 pt-2">2. Cookies & Google AdSense Advertising</h2>
      <p>
        We use third-party advertising partners, including <strong>Google AdSense</strong>, to keep SnapShrink free for all users. Google and its partners may use cookies (such as the DoubleClick DART cookie) to serve ads based on your prior visits to this website or other websites on the internet.
      </p>
      <p>
        You may opt out of personalized advertising by visiting{' '}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noreferrer"
          className="text-orange-600 underline font-medium"
        >
          Google Ads Settings
        </a>
        .
      </p>

      <h2 className="text-lg font-bold text-slate-900 pt-2">3. Analytics & Log Data</h2>
      <p>
        Standard web hosting logs (such as anonymized IP addresses, browser type, and referring pages) may be collected by our hosting provider to ensure site security, uptime, and performance. No personal file contents are ever included in analytics.
      </p>

      <h2 className="text-lg font-bold text-slate-900 pt-2">4. Contact Regarding Privacy</h2>
      <p>
        If you have any questions about this Privacy Policy, please reach out via our Contact page or email us at <strong>support@snapshrink.in</strong>.
      </p>
    </div>
  );
}

export function TermsPage() {
  useEffect(() => {
    document.title = 'Terms of Service — SnapShrink';
  }, []);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-5 text-sm text-slate-700 leading-relaxed">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-rose-600">User Agreement</span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Terms of Service</h1>
      </div>

      <p>
        By accessing and using <strong>SnapShrink</strong>, you agree to comply with and be bound by the following terms and conditions.
      </p>

      <h2 className="text-lg font-bold text-slate-900 pt-2">1. Permitted Use</h2>
      <p>
        SnapShrink provides free browser-based file compression and conversion utilities for personal, educational, and commercial workflows. You agree to process only files that you own or have legal permission to modify.
      </p>

      <h2 className="text-lg font-bold text-slate-900 pt-2">2. Disclaimer of Warranties</h2>
      <p>
        All tools on SnapShrink are provided on an "as is" and "as available" basis. While we strive for accurate target file sizes and high visual fidelity, always inspect your downloaded file before submitting it to an official examination or application portal.
      </p>

      <h2 className="text-lg font-bold text-slate-900 pt-2">3. Limitation of Liability</h2>
      <p>
        Because files are processed locally on your device, SnapShrink shall not be held liable for browser crashes, device memory limits, or rejected portal submissions. Keep a backup of your original unedited files.
      </p>
    </div>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — SnapShrink';
  }, []);

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs">
      <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Support & Feedback</span>
      <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Contact SnapShrink</h1>
      <p className="text-sm text-slate-600 mt-2">
        Have a feature request, bug report, or business inquiry? Send us a message below or email{' '}
        <strong className="text-slate-900">support@snapshrink.in</strong>.
      </p>

      {submitted ? (
        <div className="mt-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-900">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          <div>
            <p className="font-bold text-sm">Message Received!</p>
            <p className="text-xs text-emerald-700 mt-0.5">
              Thank you for reaching out. We typically respond within 24–48 hours.
            </p>
          </div>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              required
              placeholder="Enter your name"
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Message
            </label>
            <textarea
              rows="4"
              required
              placeholder="Tell us which tool or feature you need..."
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}