"use client";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const FloatingMenu = () => {
  return (
    <>
      {/* LEFT SIDE BUTTONS */}
      <div className="fixed left-0 top-1/3 z-999 flex flex-col gap-4">

        {/* Success Stories */}
        <a
          href="#success"
          className="bg-orange-500 text-white font-semibold -rotate-90 
          origin-bottom-left px-4 py-2 rounded-t-xl shadow-lg
          hover:bg-orange-600 transition cursor-pointer tracking-wide"
          style={{ writingMode: "vertical-rl" }}
        >
          Our Success Stories
        </a>

        {/* Claim Free Consultation */}
        <a
          href="#contact"
          className="bg-blue-700 text-white font-semibold -rotate-90 
          origin-bottom-left px-4 py-2 rounded-t-xl shadow-lg
          hover:bg-blue-800 transition cursor-pointer tracking-wide"
          style={{ writingMode: "vertical-rl" }}
        >
          Claim Free Consultation
        </a>
      </div>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/919667550910"
        target="_blank"
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full bg-[#25D366] 
        flex items-center justify-center shadow-xl z-999
        hover:scale-110 transition duration-300"
      >
        <FaWhatsapp className="text-white text-3xl" />
      </a>
    </>
  );
};

export default FloatingMenu;
