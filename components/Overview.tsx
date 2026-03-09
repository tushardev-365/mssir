'use client';

import Image from 'next/image';

export default function OverviewSection() {
  return (
    <section className="relative bg-white text-black py-8">

      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto px-6 text-center mb-20">
        <p className="uppercase tracking-[0.3em] text-[#2892D7] text-lg font-bold mb-4">
          Who We Are
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          We’re Advancing Research
        </h2>

        <div className="w-24 h-[3px] mx-auto bg-gradient-to-r from-[#2892D7] to-[#64B6AC] rounded-full" />
      </div>

      {/* ================= CARDS ================= */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* CARD 1 */}
        <div className="group backdrop-blur-xl bg-white/40 border border-white/60 text-black rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] hover:shadow-[0_30px_80px_rgba(0,0,0,0.18)] hover:-translate-y-2 transition duration-300">
          <div className="relative h-60 overflow-hidden">
            <Image
              src="/i1.png"
              alt="Scientific laboratory research"
              fill
              className="object-cover group-hover:scale-105 transition duration-500"
            />
          </div>

          <div className="p-8">
            <h3 className="text-xl font-semibold mb-4">
              Research Strategy & Planning
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              We provide structured research roadmaps, methodology design,
              and academic direction tailored to your doctoral journey.
            </p>

            <button className="bg-[#183446] text-white px-6 py-2 rounded-full text-sm font-medium shadow-md hover:bg-[#122833] transition">
              Get a Quote
            </button>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="group backdrop-blur-xl bg-white/40 border border-white/60 text-black rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] hover:shadow-[0_30px_80px_rgba(0,0,0,0.18)] hover:-translate-y-2 transition duration-300">
          <div className="relative h-60 overflow-hidden">
            <Image
              src="/i2.png"
              alt="PhD candidate analyzing samples"
              fill
              className="object-cover group-hover:scale-105 transition duration-500"
            />
          </div>

          <div className="p-8">
            <h3 className="text-xl font-semibold mb-4">
              Academic Writing & Publication
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              From thesis drafting to SCI & Scopus journal publications,
              we ensure your research meets global standards.
            </p>

            <button className="bg-[#183446] text-white px-6 py-2 rounded-full text-sm font-medium shadow-md hover:bg-[#122833] transition">
              Get a Quote
            </button>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="group backdrop-blur-xl bg-white/40 border border-white/60 text-black rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] hover:shadow-[0_30px_80px_rgba(0,0,0,0.18)] hover:-translate-y-2 transition duration-300">
          <div className="relative h-60 overflow-hidden">
            <Image
              src="/i3.png"
              alt="Advanced research analytics"
              fill
              className="object-cover group-hover:scale-105 transition duration-500"
            />
          </div>

          <div className="p-8">
            <h3 className="text-xl font-semibold mb-4">
              Implementation & Technical Support
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              MATLAB, Python, Java, simulations, analytics — we help
              convert theoretical research into real implementations.
            </p>

            <button className="bg-[#183446] text-white px-6 py-2 rounded-full text-sm font-medium shadow-md hover:bg-[#122833] transition">
              Get a Quote
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}