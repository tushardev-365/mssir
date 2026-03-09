'use client';

import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    title: 'University Information',
    desc: 'PhD university admission guidance and institutional insights for aspiring researchers.',
    href: '/services/university-information',
  },
  {
    title: 'Synopsis',
    desc: 'Structured research proposal writing aligned with academic and university standards.',
    href: '/services/synopsis',
  },
  {
    title: 'University Admission',
    desc: 'End-to-end assistance in securing PhD admission with expert documentation support.',
    href: '/services/university-admission',
  },
  {
    title: 'We Refer Guide',
    desc: 'Connect with experienced academic mentors and supervisors for research direction.',
    href: '/services/refer-guide',
  },
  {
    title: 'Topic Selection',
    desc: 'Innovative and publishable research topic identification tailored to your domain.',
    href: '/services/topic-selection',
  },
  {
    title: 'PhD Consultancy',
    desc: 'Professional academic consultancy for structured research development.',
    href: '/services/phd-consultancy',
  },
  {
    title: 'PhD Assistance',
    desc: 'Complete thesis and journal publication support from start to submission.',
    href: '/services/phd-assistance',
  },
  {
    title: 'PhD Help',
    desc: 'Comprehensive research implementation and documentation support.',
    href: '/services/phd-help',
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= GRID ================= */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">

          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="group relative rounded-2xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.15)] transition duration-300"
            >

              {/* IMAGE */}
              <div className="relative h-60">
                <Image
                  src={`/i${(index % 3) + 1}.png`}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* DARK GRADIENT BASE */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

              {/* CONTENT */}
              <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                <h3 className="text-lg font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {service.desc}
                </p>
              </div>

              
              {/* DARK BLUR HOVER OVERLAY */}
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition z-30 duration-300" />

              {/* MODERN ARROW LINK */}
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 z-40">
                <div className="flex items-center gap-2 text-white font-semibold text-base">
                  <span>Explore</span>
                  <span className="transform group-hover:translate-x-2 group-hover:-rotate-30 transition duration-300">
                    →
                  </span>
                </div>
              </div>

            </Link>
          ))}

        </div>

        {/* ================= SECTION FOOTER HEADER ================= */}
        <div className="text-center">

          
          <div className="w-28 h-[4px] mx-auto mb-6 bg-gray-400 rounded-full" />

          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight bg-gradient-to-r from-[#0E2A47] via-[#2892D7] to-[#64B6AC] bg-clip-text text-transparent drop-shadow-sm">
            Get Assistance at Every Step
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            From admission and topic selection to publication and implementation,
            we provide structured, research-driven guidance designed to help you
            succeed at every stage of your PhD journey.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-[#0E2A47] text-white px-8 py-3 rounded-full font-medium shadow-md hover:bg-[#123B63] transition"
          >
            Call us on +91 3232323232
          </Link>

        </div>

      </div>
    </section>
  );
}