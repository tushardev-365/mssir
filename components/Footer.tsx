'use client';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0A1F36] to-[#071421] text-gray-300 pt-24">

      {/* Subtle Top Glow */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#5FB3F3] via-transparent to-[#5FB3F3] opacity-40" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16 pb-20 relative">

        {/* COLUMN 1 */}
        <div>
          <h3 className="text-3xl font-extrabold text-white mb-6 tracking-wide">
            JN INFOTECHS
          </h3>

          <p className="text-gray-400 leading-relaxed mb-8">
            Structured PhD guidance, journal publication strategy, and
            academic research consulting tailored for scholars who aim for excellence.
          </p>

          <div className="space-y-3 text-sm text-gray-400">
            <p>Bangalore, Karnataka, India</p>
            <p>support@jninfotech.com</p>
            <p>+91 98765 43210</p>
          </div>

          {/* SOCIALS */}
          <div className="flex gap-4 mt-8">
            {["f", "in", "ig", "wa"].map((icon, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-[#5FB3F3] hover:text-white transition duration-300 cursor-pointer"
              >
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* COLUMN 2 */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-6">
            Useful Links
          </h4>

          <ul className="space-y-4">
            {["Home", "About Us", "Contact", "FAQ", "Reviews"].map((item, i) => (
              <li
                key={i}
                className="relative w-fit text-gray-400 hover:text-white transition cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#5FB3F3] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 3 - PHD ASSISTANCE */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-6">
            PhD Assistance
          </h4>

          <ul className="space-y-4">
            {[
              "Research Proposal Support",
              "Literature Review Guidance",
              "Thesis Writing",
              "Journal Publication",
              "Statistical Analysis",
            ].map((item, i) => (
              <li
                key={i}
                className="relative w-fit text-gray-400 hover:text-white transition cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#5FB3F3] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 4 */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-6">
            Academic Services
          </h4>

          <ul className="space-y-4">
            {[
              "Editing & Proofreading",
              "Plagiarism Checking",
              "Research Methodology",
              "Data Interpretation",
              "Conference Preparation",
            ].map((item, i) => (
              <li
                key={i}
                className="relative w-fit text-gray-400 hover:text-white transition cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#5FB3F3] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 text-center text-gray-500 text-sm bg-black/20 backdrop-blur-md">
        © {new Date().getFullYear()} JN INFOTECHS. All Rights Reserved.
      </div>
    </footer>
  );
}