"use client";
import React, { useState } from "react";

const QuoteForm = () => {
    const [captchaAnswer, setCaptchaAnswer] = useState("");
    const CAPTCHA_RESULT = 5 + 3;

    return (
        <section className="bg-white py-24">
            <div className="max-w-4xl mx-auto px-6">

                {/* HEADING */}
                <div className="text-center mb-14">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#0a1a2f]">
                        Get a Free{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                            Quote Today
                        </span>
                    </h2>

                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
                        Tell us about your project and our team will get back to you with a
                        customized solution tailored to your business needs.
                    </p>
                </div>

                {/* FORM CONTAINER */}
                <div className="bg-white shadow-xl rounded-2xl border border-blue-300/20 p-10">

                    <form className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* FULL NAME */}
                        <div className="flex flex-col">
                            <label className="font-semibold text-[#0a1a2f] mb-2">Full Name</label>
                            <input
                                type="text"
                                className="p-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none"
                                placeholder="Enter full name"
                            />
                        </div>

                        {/* EMAIL */}
                        <div className="flex flex-col">
                            <label className="font-semibold text-[#0a1a2f] mb-2">Email</label>
                            <input
                                type="email"
                                className="p-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none"
                                placeholder="Enter email address"
                            />
                        </div>

                        {/* CONTACT */}
                        <div className="flex flex-col">
                            <label className="font-semibold text-[#0a1a2f] mb-2">Contact Number</label>
                            <input
                                type="number"
                                className="p-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none"
                                placeholder="Enter contact number"
                            />
                        </div>

                        {/* SELECT SERVICE */}
                        <div className="flex flex-col">
                            <label className="font-semibold text-[#0a1a2f] mb-2">Select Service</label>
                            <select
                                className="p-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none"
                            >
                                <option>Select service</option>
                                <option>Web Design</option>
                                <option>Web Development</option>
                                <option>Digital Marketing</option>
                                <option>SEO & PPC</option>
                                <option>Software / CRM Development</option>
                                <option>Mobile App Development</option>
                                <option>AI & Automation</option>
                                <option>Branding</option>
                            </select>
                        </div>

                        {/* MESSAGE — full width */}
                        <div className="md:col-span-2 flex flex-col">
                            <label className="font-semibold text-[#0a1a2f] mb-2">Message</label>
                            <textarea
                                rows={5}
                                className="p-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none"
                                placeholder="Tell us more about your project..."
                            ></textarea>
                        </div>

                        {/* CAPTCHA */}
                        <div className="md:col-span-2">
                            <label className="font-semibold text-[#0a1a2f]">
                                CAPTCHA: What is <span className="text-blue-600 font-bold">5 + 3</span>?
                            </label>
                            <input
                                type="text"
                                value={captchaAnswer}
                                onChange={(e) => setCaptchaAnswer(e.target.value)}
                                className="mt-2 p-3 w-full md:w-64 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none"
                                placeholder="Enter answer"
                            />
                        </div>

                        {/* SUBMIT BUTTON */}
                        <div className="md:col-span-2 mt-6">
                            <button
                                type="submit"
                                disabled={parseInt(captchaAnswer) !== CAPTCHA_RESULT}
                                className={`w-full md:w-60 py-4 rounded-full text-lg font-semibold 
                                transition ${
                                    parseInt(captchaAnswer) === CAPTCHA_RESULT
                                        ? "bg-orange-500 hover:bg-orange-600 text-white shadow-lg"
                                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                }`}
                            >
                                Send Message
                            </button>
                        </div>

                    </form>

                </div>
            </div>
        </section>
    );
};

export default QuoteForm;
