import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { IoLocationSharp } from "react-icons/io5";
import { IoLogoWhatsapp } from "react-icons/io";

const Footer = () => {
  return (
    <section class="py-xl px-margin text-center bg-transparent">
      <div class="mx-auto space-y-12">
        <div class="h-[0.5pt] w-24 bg-secondary/30 mx-auto"></div>

        <div class="flex justify-center gap-12 text-secondary/80">
          <a
            class="flex flex-col items-center gap-2 group transition-opacity hover:opacity-70"
            href="#"
          >
            <span class="material-symbols-outlined text-2xl font-light text-white">
              <IoLocationSharp />
            </span>
            <span class="font-label-caps text-[9px] tracking-[0.2em] uppercase text-white ">
              Map
            </span>
          </a>
          <a
            class="flex flex-col items-center gap-2 group transition-opacity hover:opacity-70"
            href="#"
          >
            <span class="material-symbols-outlined text-2xl font-light text-white">
              <IoLogoWhatsapp />
            </span>
            <span class="font-label-caps text-[9px] tracking-[0.2em] uppercase text-white">
              Contact
            </span>
          </a>
        </div>

        <div class="space-y-4">
          <p class="font-body-lg italic text-white text-sm opacity-80">
            With the blessings of our elders.
          </p>
          <div class="pt-4">
            <span class="font-headline-md text-2xl text-white block mb-1 italic">
              With Love,
            </span>
            <span class="font-label-caps text-[11px] tracking-[0.6em] text-white/60 uppercase">
              Rahul &amp; Ananya
            </span>
          </div>
        </div>

        <div class="h-12"></div>
      </div>
    </section>
  );
};

export default Footer;