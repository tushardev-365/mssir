'use client';

import { useState } from 'react';

export default function Hero() {
  const [query, setQuery] = useState('');

  return (
    <section className="relative pt-20 overflow-hidden">

      {/* ================= BACKGROUND IMAGE ================= */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/bg1.png" // make sure this matches your image filename in /public
          alt="Research lab environment"
          className="w-full h-full object-cover blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid grid-cols-2 gap-16 items-center">

        {/* ================= LEFT IMAGE ================= */}
        <div className="relative">
          <div
            className="
            overflow-hidden
            rounded-tr-[160px]
            rounded-br-[160px]
            shadow-2xl
          "
          >
            <img
              src="/bg.png"
              alt="Research students in lab"
              className="w-full h-[520px] object-cover"
            />
          </div>
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div>
          <h1 className="text-5xl font-bold leading-tight text-white mb-6">
            Elevate Your Research
            <br />
            With <span className="text-[#2892D7]">Expert Guidance</span>
          </h1>

          <p className="text-lg text-gray-200 mb-8 max-w-xl">
            Discover, analyze, and accelerate your academic journey with
            structured PhD assistance, publication support, and research
            implementation expertise.
          </p>

          <div className="flex items-center bg-white rounded-xl shadow-lg shadow-[#64B6AC]/20 overflow-hidden w-full max-w-xl border border-gray-100">
            <input
              type="text"
              placeholder="Search services, publications, or research support..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-6 py-4 outline-none text-gray-700 placeholder-gray-400"
            />
            <button className="bg-[#5D737E] hover:bg-[#4e616a] text-white px-8 py-4 font-medium transition duration-200">
              Search
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}