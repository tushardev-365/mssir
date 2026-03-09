'use client';

import { useState } from 'react';

export default function GetInTouch() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thank you! We will get back to you shortly.");
  };

  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-start">

        {/* LEFT SIDE */}
        <div>
          <p className="uppercase tracking-[0.3em] text-[#5FB3F3] text-sm font-semibold mb-4">
            Contact
          </p>

          <h2 className="text-5xl font-extrabold text-[#0E2A47] leading-tight mb-6">
            Let’s Discuss Your <span className="text-[#5FB3F3]">Research</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Reach out for structured academic guidance and publication support.
          </p>

          <div className="space-y-6 text-lg">

            {/* Email */}
            <div className="flex items-center gap-3 text-gray-800">
              
              <span>
                <span className="font-semibold text-[#0E2A47]">Email:</span> support@yourdomain.com
              </span>
              <a href="mailto:support@yourdomain.com">
                <span className="text-[#5FB3F3] text-xl hover:translate-x-1 transition">
                  ↗
                </span>
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 text-gray-800">
              
              <span>
                <span className="font-semibold text-[#0E2A47]">Phone:</span> +91 98765 43210
              </span>
              <a href="tel:+919876543210">
                <span className="text-[#5FB3F3] text-xl hover:translate-x-1 transition">
                  ↗
                </span>
              </a>
            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-3 text-gray-800">
              
              <span>
                <span className="font-semibold text-[#0E2A47]">WhatsApp:</span> Chat with us
              </span>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-[#5FB3F3] text-xl hover:translate-x-1 transition">
                  ↗
                </span>
              </a>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#f8fafc] p-8 rounded-3xl shadow-2xl border border-gray-100 space-y-6"
        >

          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#0E2A47] mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="John Smith"
                required
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5FB3F3] transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0E2A47] mb-2">
                Phone / WhatsApp
              </label>
              <input
                type="text"
                name="contact"
                placeholder="+91 98765 43210"
                required
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5FB3F3] transition"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div>
            <label className="block text-sm font-semibold text-[#0E2A47] mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="johnsmith@email.com"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5FB3F3] transition"
            />
          </div>

          {/* Row 3 */}
          <div>
            <label className="block text-sm font-semibold text-[#0E2A47] mb-2">
              Your Query
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Briefly describe your research requirement..."
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5FB3F3] transition resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[#0E2A47] text-white py-3 rounded-xl font-semibold hover:bg-[#12395f] transition duration-300"
          >
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
}