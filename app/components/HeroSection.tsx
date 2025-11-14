/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import Image from "next/image";

const Hero = () => {
    return (
        <section className="bg-white text-[#0a1a2f] pt-24 pb-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* MAIN HERO HEADING */}
                <div className="text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                        Your Complete{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                            Digital Transformation Partner
                        </span>
                    </h1>

                    <p className="text-gray-700 mt-5 text-lg md:text-xl max-w-3xl mx-auto">
                        We deliver powerful digital solutions across Web, Apps, CRM, AI, Cloud, Branding & Marketing —
                        engineered for speed, scalability, and business growth.
                    </p>

                    <div className="mt-10">
                        <a
                            href="#contact"
                            className="px-8 py-3 bg-orange-500 hover:bg-orange-600 transition rounded-full text-lg font-semibold text-white"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>

                {/* SECTIONS — LEFT/RIGHT ALIGNED */}
                <div className="mt-24 space-y-32">

                    {/* 1. WEB DESIGN & DEVELOPMENT */}
                    <Section
                        title="Web Design & Development"
                        content="High-performance, user-focused websites designed for engagement. From landing pages to enterprise systems — we build fully responsive, SEO-optimized websites using modern stacks like React, Next.js, Laravel & WordPress."
                        points={[
                            "Corporate & Portfolio Websites",
                            "Landing Pages & Funnels",
                            "Custom UI/UX Design",
                            "Next.js / React / Laravel Development",
                        ]}
                        image="/web.jpg"
                        align="left"
                    />

                    {/* 2. SOFTWARE & CRM SOLUTIONS */}
                    <Section
                        title="Software & CRM Solutions"
                        content="Custom CRM, ERP, automation systems and internal tools that streamline your operations. We deliver scalable and secure applications for all business needs."
                        points={[
                            "Custom CRM Development",
                            "SaaS Web Applications",
                            "Admin Dashboards",
                            "Business Automation Systems",
                        ]}
                        image="/crm.jpg"
                        align="right"
                    />

                    {/* 3. DIGITAL MARKETING */}
                    <Section
                        title="Digital Marketing & Brand Growth"
                        content="Data-driven digital marketing strategies that enhance visibility, conversions, and long-term trust. We manage SEO, Ads, Social Media & Content with precision."
                        points={[
                            "SEO (On-page / Off-page)",
                            "Google Ads / PPC",
                            "Social Media Marketing",
                            "Content & Email Marketing",
                        ]}
                        image="/digital.jpg"
                        align="left"
                    />

                    {/* 4. MOBILE APPS */}
                    <Section
                        title="Mobile App Development"
                        content="We create fast, intuitive, high-performance mobile apps for Android, iOS, and Hybrid platforms — designed to deliver seamless user experiences."
                        points={[
                            "Android & iOS Apps",
                            "Flutter & React Native",
                            "Wearable & Smart Device Apps",
                            "API-Driven Mobile Systems",
                        ]}
                        image="/mobile.jpg"
                        align="right"
                    />

                    {/* 5. AI & CLOUD */}
                    <Section
                        title="AI, Cloud & Automation"
                        content="Leverage modern AI technologies, automation, scalable cloud systems and powerful DevOps pipelines to make your business smarter and faster."
                        points={[
                            "AI Chatbots & Automation",
                            "Cloud Deployment (AWS / GCP)",
                            "DevOps & CI/CD",
                            "Machine Learning Integrations",
                        ]}
                        image="/ai.jpg"
                        align="left"
                    />

                </div>

            </div>
        </section>
    );
};

export default Hero;

/* -----------------------------------------------
   REUSABLE SECTION COMPONENT — LIGHT VERSION
------------------------------------------------ */
const Section = ({ title, content, points, image, align }: any) => {
    const isLeft = align === "left";

    return (
        <div
            className={`flex flex-col md:flex-row items-center gap-12 ${
                isLeft ? "" : "md:flex-row-reverse"
            }`}
        >
            {/* TEXT */}
            <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold text-[#0a1a2f]">
                    {title}
                </h2>

                <p className="text-gray-700 mt-4 text-lg">
                    {content}
                </p>

                <ul className="mt-5 space-y-2 text-gray-700">
                    {points.map((p: string, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>{p}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* IMAGE */}
            <div className="md:w-1/2">
                <div className="w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-xl border border-blue-300/30">
                    <Image
                        src={image}
                        alt={title}
                        width={500}
                        height={320}
                        className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
                    />
                </div>
            </div>
        </div>
    );
};
