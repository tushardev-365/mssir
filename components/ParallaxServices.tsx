'use client';

export default function ParallaxServices() {
  return (
    <section className="relative h-[45vh] min-h-[320px] overflow-hidden flex items-center justify-center">

      {/* ================= PARALLAX VIDEO ================= */}
      <div className="absolute inset-0 -z-10">
        <video
          className="w-full h-[120%] object-cover scale-110 translate-y-[-8%]"
          src="/parallax.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Ocean Blue Overlay */}
        <div className="absolute inset-0 bg-[#0E2A47]/40" />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-wide">
          Services We Offer
        </h2>

        <div className="w-20 h-[3px] mx-auto mt-5 bg-gradient-to-r from-[#2892D7] to-[#64B6AC] rounded-full" />
      </div>

    </section>
  );
}