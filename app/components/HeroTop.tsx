/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import { FaDownload } from "react-icons/fa";
import { BsListCheck } from "react-icons/bs";
import { FaCheckCircle } from "react-icons/fa";

export default function HeroTop() {
  return (
    <section className="w-full bg-[#f8faf6] pt-28 pb-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <Image 
          src="/bg.jpg" 
          alt="pattern" 
          fill
          className="w-full h-full object-cover"
        />
      </div>
      

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#0a3f7f] leading-tight">
            Best Website Design Company
          </h1>

          <p className="text-gray-600 text-lg mt-4 max-w-xl">
            For any business website is the best way to expand its digital 
            reach and communicate its message with its target customers.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5 mt-8">
            <a
              href="#"
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 
              text-white font-semibold px-8 py-4 rounded-full shadow-md 
              transition text-lg"
            >
              <FaDownload /> Download SEO Proposal ↓
            </a>

            <a
              href="#"
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 
              text-white font-semibold px-8 py-4 rounded-full shadow-md 
              transition text-lg"
            >
              <BsListCheck className="text-xl" /> View Packages
            </a>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div>
          <div className="bg-white shadow-xl rounded-3xl p-10 text-lg space-y-4 border border-gray-100">

            <FeatureItem text="No long-term contract – cancel anytime" />
            <FeatureItem text="10+ years of SEO & digital marketing expertise" />
            <FeatureItem text="680+ successful clients served globally" />
            <FeatureItem text="Customer support 16 hours a day" />
            <FeatureItem text="Full transparency – track what your SEO specialist is doing" />
            
          </div>
        </div>

      </div>
    </section>
  );
}

/* FEATURE ITEM COMPONENT */
const FeatureItem = ({ text }: any) => (
  <div className="flex items-start gap-3">
    <FaCheckCircle className="text-green-500 mt-1 text-xl" />
    <p className="text-gray-700 font-medium">{text}</p>
  </div>
);
