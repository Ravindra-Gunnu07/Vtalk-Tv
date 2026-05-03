import React from "react";
import { SiYoutube, SiX, SiInstagram, SiFacebook } from "react-icons/si";
export default function Footer() {
  return (
    <footer className="bg-[#000000] text-white pt-16 pb-8 border-t border-white/10">
      <div className="mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a
              href="#hero"
              className="inline-block mb-6 hover:opacity-90 transition-opacity"
            >
              <img
                src="/ns-media-logo.png"
                alt="NS Media Creative Works Pvt. Ltd — VTalk TV"
                className="h-48 md:h-56 lg:h-64 w-auto object-contain hover:scale-105 transition-transform duration-200"
              />
            </a>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed ml-1 md:ml-2">
              Voices That Inspire. The premier Vtalk TV platform delivering
              authentic stories and professional journalism.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold mb-5 text-gray-100 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Highlights", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-base font-semibold mb-5 text-gray-100 tracking-wide">
              Follow Us
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.youtube.com/@VtalkTV"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF0000] transition-all duration-300 hover:scale-110"
                aria-label="YouTube"
              >
                <SiYoutube className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/25 transition-all duration-300 hover:scale-110"
                aria-label="X / Twitter"
              >
                <SiX className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E1306C] transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1877F2] transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 VTALK TV. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
