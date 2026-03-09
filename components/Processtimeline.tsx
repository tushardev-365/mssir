'use client';

import { useState } from 'react';

const steps = [
  {
    title: 'Initial Consultation',
    content:
      'We begin with a structured consultation call to understand your academic goals, research background, and university expectations.',
  },
  {
    title: 'Requirement Analysis',
    content:
      'Our experts analyze your domain, research objectives, and documentation requirements to design a strategic roadmap.',
  },
  {
    title: 'Research Planning',
    content:
      'We structure your topic, methodology, and implementation strategy aligned with global academic standards.',
  },
  {
    title: 'Documentation & Writing',
    content:
      'Thesis drafting, synopsis preparation, journal formatting, and academic compliance support.',
  },
  {
    title: 'Publication & Submission',
    content:
      'SCI / Scopus journal submission, revisions, and final university documentation assistance.',
  },
  {
    title: 'Final Support & Completion',
    content:
      'Viva preparation, final corrections, and complete end-to-end research guidance until completion.',
  },
];

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  const progressPercent =
    (activeStep / (steps.length - 1)) * 100;

  return (
    <section className="bg-gradient-to-b from-[#081521] via-[#0B1C2D] to-[#0F2438] text-white py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* ================= TIMELINE ================= */}
        <div className="relative mb-24">

          {/* Base Line (Thicker + Light) */}
          <div className="absolute top-5 left-0 w-full h-[6px] bg-white/20 rounded-full" />

          {/* Active Progress Line */}
          <div
            className="absolute top-5 left-0 h-[6px] bg-[#2892D7] rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />

          <div className="flex justify-between relative z-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col items-center w-full text-center"
              >
                <button
                  onClick={() => setActiveStep(index)}
                  className={`relative z-20 w-12 h-12 flex items-center justify-center rounded-full font-semibold transition-all duration-300
                    ${
                      index <= activeStep
                        ? 'bg-[#2892D7] text-white shadow-[0_0_25px_rgba(40,146,215,0.6)]'
                        : 'bg-[#142B3F] text-white/60 border border-white/20 hover:bg-[#1a3a57]'
                    }
                  `}
                >
                  {index + 1}
                </button>

                <span
                  className={`mt-4 text-sm transition ${
                    index === activeStep
                      ? 'text-[#5FB3F3]'
                      : 'text-white/50'
                  }`}
                >
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-14 text-center backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition duration-500">

          <h3 className="text-3xl font-semibold mb-6 text-[#5FB3F3]">
            {steps[activeStep].title}
          </h3>

          <p className="text-white/80 leading-relaxed max-w-3xl mx-auto">
            {steps[activeStep].content}
          </p>

          {/* Navigation */}
          <div className="flex justify-center gap-6 mt-14">

            <button
              onClick={() =>
                setActiveStep((prev) =>
                  prev > 0 ? prev - 1 : prev
                )
              }
              disabled={activeStep === 0}
              className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 transition"
            >
              ← Previous
            </button>

            <button
              onClick={() =>
                setActiveStep((prev) =>
                  prev < steps.length - 1 ? prev + 1 : prev
                )
              }
              disabled={activeStep === steps.length - 1}
              className="px-8 py-3 rounded-full bg-[#2892D7] hover:bg-[#1f7cc0] transition"
            >
              Next →
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}