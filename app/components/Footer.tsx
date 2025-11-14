/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0a1a2f] text-white pt-20 pb-10">

      {/* TOP HEADING SECTION */}
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-snug">
          We Are The Best In  
          <span className="bg-linear-to-r from-orange-400 to-blue-500 bg-clip-text text-transparent">
            {" "}
            Web, Software & Digital Solutions  
          </span>
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto mt-4 text-lg">
          Delivering world-class Web Development, CRM Systems, Mobile Apps, Cloud, Branding & Digital Marketing services for businesses across the globe.
        </p>
      </div>

      {/* FOOTER MAIN GRID */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">

        {/* LEFT: Address + Social */}
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            🇮🇳 India
          </h3>
          <p className="text-gray-300 leading-relaxed">
            H-25, G1, Sector-63,<br />
            Noida (UP) 201301, India
          </p>

          <h3 className="text-xl font-bold mt-8 mb-4 flex items-center gap-2">
            🇺🇸 USA
          </h3>
          <p className="text-gray-300 leading-relaxed">
            433 N Camden Drive,<br />
            Suite 600, Beverly Hills,<br />
            CA 90210
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-8">
            <IconBox><FaFacebookF /></IconBox>
            <IconBox><FaLinkedinIn /></IconBox>
            <IconBox><FaYoutube /></IconBox>
            <IconBox><FaInstagram /></IconBox>
          </div>
        </div>

        {/* MIDDLE: Contact */}
        <div>
          <ContactCard
            label="WhatsApp"
            value="0120-434-0634"
            icon="phone"
          />
          <ContactCard
            label="Call Us"
            value="+91-966-755-0910"
            icon="phone"
          />
          <ContactCard
            label="Send Us Mail"
            value="info@qorvatech.com"
            icon="mail"
          />
        </div>

        {/* RIGHT: Footer Links */}
        <div className="grid grid-cols-2 gap-6">

          <div className="space-y-3">
            {["About", "Contact", "Pricing", "Blogs", "Portfolio", "Career", "Sitemap"].map((txt, i) => (
              <FooterLink key={i}>{txt}</FooterLink>
            ))}
          </div>

          <div className="space-y-3">
            {["SEO", "PPC", "Social Media", "Web Designing", "Web Development", "Ecommerce Website", "CMS Website Development"].map((txt, i) => (
              <FooterLink key={i}>{txt}</FooterLink>
            ))}
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-blue-500/20 mt-12 pt-6 text-center text-gray-400 text-sm px-6">
        Copyright 2025 <span className="text-white font-semibold">Qorvatech Pvt. Ltd.</span>.
        All rights reserved. | Digital Marketing Agency/Company in Noida, Delhi NCR, India.
        <div className="mt-2 space-x-3">
          <a className="hover:text-white">Privacy Policy</a> |
          <a className="hover:text-white">Terms of Service</a> |
          <a className="hover:text-white">Legal Disclaimer</a> |
          <a className="hover:text-white">Refund Policy</a>
        </div>
      </div>

    </footer>
  );
};

export default Footer;

/* REUSABLE COMPONENTS */

const IconBox = ({ children }: any) => (
  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition">
    {children}
  </div>
);

const FooterLink = ({ children }: any) => (
  <p className="text-gray-300 hover:text-orange-400 transition cursor-pointer">
    {children}
  </p>
);

const ContactCard = ({ label, value, icon }: any) => (
  <div className="flex items-center gap-4 mb-8">
    <div className="h-12 w-12 flex items-center justify-center bg-orange-500 rounded-lg text-white">
      {icon === "phone" ? (
        <svg className="w-6 h-6" fill="none" stroke="white" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M15 10l4.553-4.553a1 1 0 00-1.414-1.414L13 8.172m2 1.828L19.172 5m0 0a16.001 16.001 0 01-4.95 10.607 16.001 16.001 0 01-10.607 4.95m0 0l-2.829-2.829m2.829 2.829l2.829-2.829"
          />
        </svg>
      ) : (
        <svg className="w-6 h-6" fill="none" stroke="white" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M16 12H8m8 0l-4 4m4-4l-4-4m0 0v8"
          />
        </svg>
      )}
    </div>

    <div>
      <p className="text-gray-300 text-sm">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  </div>
);
