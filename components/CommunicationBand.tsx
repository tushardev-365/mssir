'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function CommunicationBand() {
  return (
    <section className="relative h-full flex items-center overflow-hidden">

      {/* ================= BACKGROUND IMAGE ================= */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/i1.png"
          alt="Communication background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0B1C2D]/70" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 items-center gap-12 text-white">

        
{/* ================= LEFT SIDE (WhatsApp UI Mock) ================= */}
<div className="bg-white/10 backdrop-blur-md border border-white/20  px-6 py-12 shadow-[0_15px_50px_rgba(0,0,0,0.4)] max-w-md">

  <div className="space-y-4">

    {/* User */}
    <div className="flex justify-end">
      <div className="bg-[#25D366] text-black rounded-2xl px-4 py-2.5 text-sm max-w-[80%]">
        Hello, I’d like guidance for my PhD Research.
      </div>
    </div>

    {/* Expert */}
    <div className="flex justify-start">
      <div className="bg-white/20 rounded-2xl px-4 py-2.5 text-sm max-w-[80%]">
        Absolutely. Let’s structure your process step-by-step.
      </div>
    </div>

    {/* User */}
    <div className="flex justify-end">
      <div className="bg-[#25D366] text-black rounded-2xl px-4 py-2.5 text-sm max-w-[80%]">
        I’m confused about topic selection and publication requirements.
      </div>
    </div>

    {/* Expert */}
    <div className="flex justify-start">
      <div className="bg-white/20 rounded-2xl px-4 py-2.5 text-sm max-w-[80%]">
        We’ll shortlist strong research areas aligned with Scopus / SCI standards.
      </div>
    </div>

    {/* User */}
    <div className="flex justify-end">
      <div className="bg-[#25D366] text-black rounded-2xl px-4 py-2.5 text-sm max-w-[80%]">
        That sounds reassuring.
      </div>
    </div>

    {/* Typing */}
    <div className="flex items-center gap-2 text-white/70 text-xs pt-1">
      <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
      <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-150"></span>
      <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-300"></span>
      <span>Don't wait more, get in touch...</span>
    </div>

  </div>
</div>

        {/* ================= RIGHT SIDE CONTENT ================= */}
        <div>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Flawless Communication
          </h2>

          <p className="text-white/80 mb-8 max-w-xl leading-relaxed">
  Real-time clarity. Direct expert responses. Structured academic guidance without delay. 
  From topic confusion to publication standards, we respond with precision and direction 
  so your research never stalls due to uncertainty. Every message moves you forward.
</p>

          <Link
            href="https://wa.me/916668880000"
            target="_blank"
            className="inline-flex items-center gap-3 bg-[#25D366] text-black px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12.04 2C6.54 2 2 6.43 2 11.93c0 2.09.64 4.03 1.73 5.63L2 22l4.59-1.69c1.54.85 3.3 1.3 5.09 1.3 5.5 0 10.04-4.43 10.04-9.93S17.54 2 12.04 2zm5.77 14.34c-.24.67-1.39 1.28-1.91 1.36-.49.08-1.1.11-1.77-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.93 0-1.39.73-2.07.99-2.36.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.51.24.58.82 2.01.89 2.16.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.32.38-.45.51-.15.15-.3.31-.13.61.17.29.75 1.24 1.61 2.01 1.11.99 2.05 1.3 2.34 1.45.29.15.46.13.63-.08.17-.21.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.71.81 2.01.96.29.15.49.22.56.34.07.12.07.68-.17 1.35z" />
            </svg>
            Chat on WhatsApp
          </Link>

        </div>

      </div>

    </section>
  );
}