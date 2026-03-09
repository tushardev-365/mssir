'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function CoreValuesSection() {
  return (
    <section className="relative bg-[#F8FBFE] py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* ================= LEFT CONTENT ================= */}
        <div className="relative z-10">

          <p className="uppercase tracking-[0.3em] text-[#5FB3F3] font-semibold text-sm mb-6">
            Our Core Values
          </p>

          <h2 className="text-5xl font-extrabold leading-tight mb-8 text-[#0E2A47]">
            Structured Guidance. <br />
            Intellectual Integrity. <br />
            Predictable Success.
          </h2>

          <p className="text-gray-600 leading-relaxed mb-10 max-w-xl">
            We believe academic success is not accidental, it is engineered.
            Through clarity, precision, and expert-backed strategy, we remove
            uncertainty from your research journey and replace it with
            measurable progress and confident execution.
          </p>

          <p className="text-gray-600 leading-relaxed mb-12 max-w-xl">
            When you work with us, you gain structured direction,
            publication-focused insight, and an experienced research system
            designed to protect your time, your credibility, and your outcome.
          </p>

          {/* ================= BUTTONS ================= */}
          <div className="flex flex-wrap gap-6">

            <Link
              href="/contact"
              className="px-8 py-3 rounded-full border border-[#0E2A47] text-[#0E2A47] font-medium hover:bg-[#0E2A47] hover:text-white transition"
            >
              Fill the Form
            </Link>

            <Link
              href="/contact"
              className="px-8 py-3 rounded-full border border-[#0E2A47] text-[#0E2A47] font-medium hover:bg-[#0E2A47] hover:text-white transition"
            >
              Reach Us
            </Link>

          </div>
        </div>

        {/* ================= RIGHT ABSTRACT IMAGE ================= */}
        {/* ================= RIGHT VIDEO ================= */}
<div className="relative h-[520px] flex items-center justify-end">

  <div className="relative w-[115%] h-full">

    <video
      src="/class.mp4"
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover"
    />

    {/* Smooth white blend toward left */}
    <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#F8FBFE]/70 to-[#F8FBFE]" />

  </div>

</div>

      </div>
    </section>
  );
}