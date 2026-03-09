'use client';

import { useState } from 'react';

const articles = [
  { id: 1, image: "/i1.png", title: "Designing Research Questions That Withstand Peer Review", desc: "Strong doctoral research begins with a precisely framed question that addresses a genuine gap in existing literature and theory." },
  { id: 2, image: "/i2.png", title: "Structuring a Literature Review for Academic Impact", desc: "Move beyond summary writing and build a conceptual framework that clearly positions your study within scholarly debates." },
  { id: 3, image: "/i3.png", title: "Choosing the Right Research Methodology", desc: "Understand how philosophical foundations influence whether qualitative, quantitative, or mixed methods best serve your objectives." },
  { id: 4, image: "/i1.png", title: "Turning a Thesis Chapter into a Journal Article", desc: "Learn how to restructure dissertation content into a concise manuscript that meets Scopus and Web of Science standards." },
  { id: 5, image: "/i2.png", title: "Avoiding Common Statistical Interpretation Errors", desc: "Incorrect model assumptions and weak hypothesis framing can significantly weaken otherwise strong datasets." },
  { id: 6, image: "/i3.png", title: "Writing a Discussion Chapter That Demonstrates Contribution", desc: "A compelling discussion links findings back to theory, practice, and broader academic discourse." },
  { id: 7, image: "/i1.png", title: "Navigating Institutional Ethics Approval Smoothly", desc: "Well-prepared research protocols and participant safeguards reduce delays in ethics committee reviews." },
  { id: 8, image: "/i2.png", title: "Building a Publication Strategy During Your PhD", desc: "Strategic journal targeting and citation planning can strengthen your academic profile before graduation." },
  { id: 9, image: "/i3.png", title: "Aligning Research Objectives with Data Collection", desc: "Every survey question and interview prompt should directly support your primary research aims." },
  { id: 10, image: "/i1.png", title: "Improving Research Proposal Acceptance Rates", desc: "Funding bodies and supervisors look for clarity, feasibility, originality, and measurable impact." },
  { id: 11, image: "/i2.png", title: "Responsible Use of AI Tools in Academic Writing", desc: "Integrating AI ethically into research workflows requires transparency, citation awareness, and integrity." },
  { id: 12, image: "/i3.png", title: "Establishing Authority in Your Research Domain", desc: "Conference presentations, collaborations, and consistent publishing build long-term scholarly recognition." },
];

export default function ArticleCarousel() {
  const itemsPerPage = 3;
  const totalPages = Math.ceil(articles.length / itemsPerPage);
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPage((prev) =>
        prev === totalPages - 1 ? 0 : prev + 1
      );
      setIsAnimating(false);
    }, 200);
  };

  const handlePrev = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPage((prev) =>
        prev === 0 ? totalPages - 1 : prev - 1
      );
      setIsAnimating(false);
    }, 200);
  };

  const startIndex = currentPage * itemsPerPage;
  const visibleArticles = articles.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="w-full py-16 bg-gray-100">
      <div className="text-center mb-16">
        <p className="uppercase tracking-[0.3em] text-[#5FB3F3] text-sm font-semibold mb-4">
          Thought Leadership
        </p>
        <h2 className="text-5xl font-extrabold text-[#0E2A47]">
          Latest Articles
        </h2>
      </div>

      <div className="max-w-6xl mx-auto relative">

        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="absolute -left-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-blue-900 text-white flex items-center justify-center shadow"
        >
          ←
        </button>

        {/* Cards */}
        <div
          className={`grid grid-cols-3 gap-8 transition-all duration-300 ${
            isAnimating ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'
          }`}
        >
          {visibleArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {article.desc}
                </p>
                <button className="text-blue-600 font-medium">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="absolute -right-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-blue-900 text-white flex items-center justify-center shadow"
        >
          →
        </button>

      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-10">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentPage
                ? 'bg-blue-900 w-6'
                : 'bg-gray-400 w-3'
            }`}
          />
        ))}
      </div>
    </div>
  );
}