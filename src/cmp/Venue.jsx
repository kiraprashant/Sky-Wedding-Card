import React from "react";
import { IoLocationSharp } from "react-icons/io5";


const Venue = () => {
  return (
    <section className="mt-24 px-5">
      <div
        className="
          relative
          overflow-hidden

          rounded-[32px]

          bg-white/5
          backdrop-blur-md

          border border-white/10

          shadow-[0_8px_40px_rgba(0,0,0,0.25)]

          p-7

          flex
          flex-col
          gap-7
        "
      >
        {/* Glow */}
        <div
          className="
            absolute
            -top-20
            -right-20
            w-40
            h-40
            bg-purple-500/20
            blur-3xl
            rounded-full
          "
        />

        {/* Header */}
        <div className="relative z-10 flex flex-col items-center text-center gap-3">
          <div
            className="
              w-14
              h-14
              rounded-full

              bg-white/10
              border border-white/10

              flex
              items-center
              justify-center
            "
          >
            <span className="material-symbols-outlined text-white text-3xl">
            <IoLocationSharp />
            </span>
          </div>

          <div>
            <p
              className="
                text-white/60
                uppercase
                tracking-[0.3em]
                text-[11px]
                mb-2
              "
            >
              Wedding Venue
            </p>

            <h2 className="text-3xl font-semibold text-white">
              Blue Lagoon Estate
            </h2>

            <p className="text-white/70 mt-2 leading-relaxed text-sm">
              124 Celestial Way, Horizon Valley, CA
            </p>
          </div>
        </div>

        {/* Image */}
        <div
          className="
            relative
            h-56
            overflow-hidden
            rounded-3xl
            group
          "
        >
          <img
            alt="Blue Lagoon Estate"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy5qDVQi8OPRkVov3kfQtAoPvJLi40oTCfba7RdXH97wxRr8nPkO1PmpsPBekEo8dHRYTXbxdK4OcHRFaZ6QofNIcL8UEqSm_q94p7oAmJ6in8O-COF5eWetaOrLoAWQhEzKy4SxVYRQOTkRWOdEkZ0Pd57AYAL6iGJDjq8a9udAZG3s-Fr_VaJ0uXQLP-a82_XXHGHHN4GRQa8-6eMf8xz4FgCcGY3mRaOhLT7HMnxvoFewIJcSsbhlk6WWNqut4Ang42ZRYYddo"
            className="
              w-full
              h-full
              object-cover

              transition-transform
              duration-700

              group-hover:scale-110
            "
          />

          {/* Overlay */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/50
              via-black/10
              to-transparent
            "
          />

          {/* Floating label */}
          <div
            className="
              absolute
              bottom-4
              left-4

              bg-black/30
              backdrop-blur-md

              border border-white/10

              px-4
              py-2
              rounded-full
            "
          >
            <p className="text-white text-xs tracking-widest uppercase">
              Scenic Outdoor Venue
            </p>
          </div>
        </div>

        {/* Button */}
        <button
          className="
            relative
            overflow-hidden

            w-full
            py-4

            rounded-2xl

            bg-white
            text-black

            font-semibold
            tracking-[0.2em]
            text-xs

            transition-all
            duration-300

            hover:scale-[1.02]
            active:scale-95
          "
        >
          <span
            className="
              flex
              items-center
              justify-center
              gap-2
            "
          >
            <span className="material-symbols-outlined text-sm">
              map
            </span>

            VIEW ON MAP
          </span>
        </button>
      </div>
    </section>
  );
};

export default Venue;