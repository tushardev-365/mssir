'use client';

export default function GoogleReviews() {
  const reviews = [
    {
      name: "K Vb",
      initial: "K",
      time: "9 months ago",
      text: "I highly recommend this center for Ph.D. studies! The guidance provided is exceptional. Special thanks to the entire team for their consistent support.",
    },
    {
      name: "Suganthi E",
      initial: "S",
      time: "12 months ago",
      text: "I highly recommend this centre for their continuous support and guidance to complete Ph.D successfully and on time.",
    },
    {
      name: "Priya SP",
      initial: "P",
      time: "13 months ago",
      text: "I am very much satisfied with my Thesis work here. They completed the work on time and delivered excellent results.",
    },
  ];

  return (
    <section className="w-full bg-[#f4f4f4] py-24">

      {/* 🔹 NEW HEADING */}
      <div className="max-w-6xl mx-auto px-6 text-center mb-16">
        <p className="uppercase tracking-[0.3em] text-[#5FB3F3] text-sm font-semibold mb-4">
          Testimonials
        </p>
        <h2 className="text-5xl font-extrabold text-[#0E2A47] leading-tight">
          Hear From Scholars We’ve Guided
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Real experiences from doctoral researchers who trusted us with their academic journey.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 items-center">

        {/* LEFT SUMMARY */}
        <div>
          <h3 className="text-3xl font-extrabold text-black mb-4">
            EXCELLENT
          </h3>

          <div className="flex text-yellow-400 text-4xl mb-4">
            ★★★★★
          </div>

          <p className="text-gray-700 mb-4">
            Based on <span className="font-semibold">38 reviews</span>
          </p>

          <img
            src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
            alt="Google"
            className="w-28"
          />
        </div>

        {/* REVIEW CARDS */}
        <div className="md:col-span-3 grid md:grid-cols-3 gap-6">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
              style={{
                backgroundImage:
                  "radial-gradient(#e5e7eb 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            >
              <img
                src="https://www.gstatic.com/images/branding/product/1x/googleg_32dp.png"
                alt="Google"
                className="absolute top-5 right-5 w-5 h-5"
              />

              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-semibold mr-3">
                  {review.initial}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    {review.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {review.time}
                  </p>
                </div>
              </div>

              <div className="flex text-yellow-400 mb-3 text-lg">
                ★★★★★
              </div>

              <p className="text-gray-700 text-sm leading-relaxed">
                {review.text}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}