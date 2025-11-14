"use client";
import React from "react";

const SideTabs = () => {
    return (
        <div className="fixed left-0 top-1/3 z-999 flex flex-col gap-3">

            {/* SUCCESS STORIES */}
            <a
                href="#success"
                className="bg-[#eb6f27] text-white font-bold text-[17px]
        px-4 py-3 rounded-r-xl shadow-lg hover:bg-[#d46121] transition
        origin-left rotate-90 block"
            >
                Our Success Stories
            </a>

            {/* CLAIM FREE CONSULTATION */}
            <a
                href="#contact"
                className="bg-[#0b4c92] text-white font-bold text-[17px]
        px-4 py-3 rounded-r-xl shadow-lg hover:bg-[#083d75] transition
        origin-left rotate-90 block"
            >
                Claim Free Consultation
            </a>

        </div>
    );
};

export default SideTabs;
