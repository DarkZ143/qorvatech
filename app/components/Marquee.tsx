'use client';
import React from 'react';

const Marquee = () => {
    return (
        <div className="overflow-hidden bg-[#0d1f36] text-white py-3 border-b border-blue-700 shadow-lg">
            <div className="marquee inline-block whitespace-nowrap font-semibold text-[15px] tracking-wide">

                {/** Duplicate content for smooth infinite loop */}
                <MarqueeItems />
                <MarqueeItems />

            </div>

            <style jsx>{`
                .marquee {
                    animation: scrollLeft 18s linear infinite;
                }

                @keyframes scrollLeft {
                    0%   { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </div>
    );
};

const MarqueeItems = () => (
    <>
        <span className="mx-8 text-orange-400">
            🚀 #1 Digital Marketing Agency in India
        </span>
        <span className="mx-8 text-blue-400">|</span>

        <span className="mx-8">Award-Winning Web Design Company</span>
        <span className="mx-8 text-blue-400">|</span>

        <span className="mx-8">Custom Web Development & Apps</span>
        <span className="mx-8 text-blue-400">|</span>

        <span className="mx-8">SEO • SMM • Google Ads Experts</span>
        <span className="mx-8 text-blue-400">|</span>

        <span className="mx-8">Free Consultation • Limited Slots</span>
        <span className="mx-8 text-blue-400">|</span>
    </>
);

export default Marquee;
