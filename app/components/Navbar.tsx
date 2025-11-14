/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React, { useState } from 'react';
import Logo from '@/app/logo.jpg'
import Image from 'next/image';

const MenuIcon = () => (
  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

const CloseIcon = () => (
  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ArrowIcon = ({ open }: any) => (
  <svg
    className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Mobile mega menu states
  const [dmOpen, setDmOpen] = useState(false);
  const [wdOpen, setWdOpen] = useState(false);
  const [devOpen, setDevOpen] = useState(false);
  const [appOpen, setAppOpen] = useState(false);

  return (
    <>
      {/* BLUR BACKDROP */}
      <div
        className={`fixed inset-0 backdrop-blur-md bg-black/40 transition-opacity duration-300 z-998 ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setMobileOpen(false)}
      />

      <nav className="bg-[#0a1a2f] text-white shadow-lg sticky top-0 z-999">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">

            {/* LOGO */}
            <div className="text-2xl font-bold">
              <Image src={Logo} alt="Qorvatech Logo" width={150} height={50} className="object-contain" />
            </div>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden md:flex items-center space-x-10">

              {/* DIGITAL MARKETING */}
              <MegaMenu title="Digital Marketing">
                <MegaMenuColumn title="SEO">
                  <MenuItem>On-Page SEO</MenuItem>
                  <MenuItem>Off-Page SEO</MenuItem>
                  <MenuItem>Technical SEO</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Social Media Marketing">
                  <MenuItem>Instagram Marketing</MenuItem>
                  <MenuItem>Facebook Ads</MenuItem>
                  <MenuItem>LinkedIn Marketing</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Google Ads / PPC">
                  <MenuItem>Search Ads</MenuItem>
                  <MenuItem>Display Ads</MenuItem>
                  <MenuItem>YouTube Ads</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Content & Email">
                  <MenuItem>Content Strategy</MenuItem>
                  <MenuItem>Blog Writing</MenuItem>
                  <MenuItem>Email Automation</MenuItem>
                </MegaMenuColumn>
              </MegaMenu>

              {/* WEB DESIGN */}
              <MegaMenu title="Web Design">
                <MegaMenuColumn title="Corporate Design">
                  <MenuItem>Business Website</MenuItem>
                  <MenuItem>Portfolio Websites</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="UI/UX">
                  <MenuItem>Wireframing</MenuItem>
                  <MenuItem>Figma UI</MenuItem>
                  <MenuItem>Prototyping</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Models">
                  <MenuItem>Landing Pages</MenuItem>
                  <MenuItem>Multi-Page Websites</MenuItem>
                  <MenuItem>Website Redesign</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Creative">
                  <MenuItem>Motion Graphics</MenuItem>
                  <MenuItem>Illustrations</MenuItem>
                </MegaMenuColumn>
              </MegaMenu>

              {/* WEB DEVELOPMENT */}
              <MegaMenu title="Web Development">
                <MegaMenuColumn title="Core">
                  <MenuItem>Custom Websites</MenuItem>
                  <MenuItem>Full-Stack</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="CMS">
                  <MenuItem>WordPress</MenuItem>
                  <MenuItem>Shopify</MenuItem>
                  <MenuItem>WooCommerce</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Backend">
                  <MenuItem>API Development</MenuItem>
                  <MenuItem>Database Design</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Advanced">
                  <MenuItem>CRM Systems</MenuItem>
                  <MenuItem>Admin Panels</MenuItem>
                </MegaMenuColumn>
              </MegaMenu>

              {/* APPS */}
              <MegaMenu title="Apps">
                <MegaMenuColumn title="Mobile">
                  <MenuItem>Android Apps</MenuItem>
                  <MenuItem>iOS Apps</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Hybrid">
                  <MenuItem>React Native</MenuItem>
                  <MenuItem>Flutter</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Enterprise">
                  <MenuItem>Business Apps</MenuItem>
                  <MenuItem>Wearable Apps</MenuItem>
                </MegaMenuColumn>

                <MegaMenuColumn title="Special">
                  <MenuItem>AR / VR</MenuItem>
                  <MenuItem>AI Apps</MenuItem>
                </MegaMenuColumn>
              </MegaMenu>

              <a className="hover:text-orange-400">Pricing</a>
              

              {/* DESKTOP: CONTACT BUTTON */}
              <a className="ml-4 px-6 py-2 bg-orange-500 rounded-full shadow-md hover:bg-orange-600 cursor-pointer">
                Contact
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button className="md:hidden" onClick={() => setMobileOpen(true)}>
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* MOBILE SLIDE MENU */}
        <div
          className={`fixed top-0 left-0 h-full w-[83%] max-w-sm bg-[#0a1a2f] text-white 
          z-999 transform transition-transform duration-300 ease-in-out 
          overflow-y-auto pb-20
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="flex justify-between p-5">
            <span className="text-xl font-bold">Menu</span>
            <button onClick={() => setMobileOpen(false)}>
              <CloseIcon />
            </button>
          </div>

          <div className="px-6 space-y-6">

            {/* MOBILE: DIGITAL MARKETING */}
            <MobileMega
              open={dmOpen}
              setOpen={setDmOpen}
              title="Digital Marketing"
              columns={[
                { title: "SEO", items: ["On-Page SEO", "Off-Page SEO", "Technical SEO"] },
                { title: "Social Media Marketing", items: ["Instagram Marketing", "Facebook Ads", "LinkedIn Marketing"] },
                { title: "Google Ads / PPC", items: ["Search Ads", "Display Ads", "YouTube Ads"] },
                { title: "Content & Email", items: ["Content Strategy", "Blog Writing", "Email Automation"] },
              ]}
            />

            {/* MOBILE: WEB DESIGN */}
            <MobileMega
              open={wdOpen}
              setOpen={setWdOpen}
              title="Web Design"
              columns={[
                { title: "Corporate Design", items: ["Business Website", "Portfolio Websites"] },
                { title: "UI/UX", items: ["Wireframing", "Figma UI", "Prototyping"] },
                { title: "Models", items: ["Landing Pages", "Multi-Page Websites", "Website Redesign"] },
                { title: "Creative", items: ["Motion Graphics", "Illustrations"] },
              ]}
            />

            {/* MOBILE: WEB DEVELOPMENT */}
            <MobileMega
              open={devOpen}
              setOpen={setDevOpen}
              title="Web Development"
              columns={[
                { title: "Core", items: ["Custom Websites", "Full-Stack"] },
                { title: "CMS", items: ["WordPress", "Shopify", "WooCommerce"] },
                { title: "Backend", items: ["API Development", "Database Design"] },
                { title: "Advanced", items: ["CRM Systems", "Admin Panels"] },
              ]}
            />

            {/* MOBILE: APPS */}
            <MobileMega
              open={appOpen}
              setOpen={setAppOpen}
              title="Apps"
              columns={[
                { title: "Mobile", items: ["Android Apps", "iOS Apps"] },
                { title: "Hybrid", items: ["React Native", "Flutter"] },
                { title: "Enterprise", items: ["Business Apps", "Wearable Apps"] },
                { title: "Special", items: ["AR / VR", "AI Apps"] },
              ]}
            />

            <MobileText>Pricing</MobileText>
            

            {/* MOBILE: CONTACT BUTTON */}
            <a className="block w-full text-center mt-6 py-3 bg-orange-500 rounded-full font-semibold">
              Contact
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

/* ==========================================================
   DESKTOP MEGA MENU
========================================================== */

const MegaMenu = ({ title, children }: any) => (
  <div className="relative group">
    <button className="font-medium hover:text-orange-400">{title}</button>

    <div
      className="absolute left-0 top-full hidden group-hover:flex
      bg-white text-black w-[760px] rounded-xl shadow-2xl p-6 mt-4 z-50
      opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0
      transition-all duration-300 ease-out"
    >
      <div className="grid grid-cols-4 gap-8">{children}</div>
    </div>
  </div>
);

const MegaMenuColumn = ({ title, children }: any) => (
  <div>
    <h4 className="text-blue-700 font-semibold mb-3">{title}</h4>
    <ul className="space-y-2">{children}</ul>
  </div>
);

const MenuItem = ({ children }: any) => (
  <li className="text-gray-700 hover:text-orange-500 cursor-pointer transition">
    {children}
  </li>
);

/* ==========================================================
   MOBILE MEGA MENU (OPTION A)
========================================================== */

const MobileMega = ({ title, open, setOpen, columns }: any) => (
  <div>
    <button
      onClick={() => setOpen(!open)}
      className="flex justify-between items-center w-full py-3 border-b border-gray-700 text-lg"
    >
      <span>{title}</span>
      <ArrowIcon open={open} />
    </button>

    <div
      className={`overflow-hidden transition-all duration-300 ${
        open ? 'max-h-[800px] opacity-100 mt-3' : 'max-h-0 opacity-0'
      }`}
    >
      <div className="space-y-6 pl-2">

        {columns.map((col: any, idx: number) => (
          <div key={idx}>
            <h4 className="text-blue-400 font-semibold text-lg">{col.title}</h4>
            <ul className="mt-2 space-y-1 pl-3">
              {col.items.map((item: string, i: number) => (
                <li
                  key={i}
                  className="text-gray-300 border-b border-gray-800 py-1 text-[15px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

      </div>
    </div>
  </div>
);

const MobileText = ({ children }: any) => (
  <div className="text-lg border-b border-gray-700 py-2">{children}</div>
);

export default Navbar;
