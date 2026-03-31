import React from "react";
import bg from "../image/hero.png"

import logo from "../logo/logo_Edited.png"

export default function Home() {
  return (
    <div className="font-sans text-gray-800 ">
      
      {/* Navbar */}
     <nav className="fixed top-0 w-full bg-white/90 
              backdrop-blur-md shadow-sm z-50 px-6 md:px-16 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left Menu - Takes up 1/3 of space */}
          <div className="hidden md:flex flex-1 gap-8 justify-start font-medium text-sm uppercase tracking-widest text-emerald-900">
            <a href="#home" className="hover:text-emerald-600 transition">Home</a>
            <a href="#experiences" className="hover:text-emerald-600 transition">Experiences</a>
          </div>

          {/* Center Logo - Centered within the flex container */}
          <div className="flex-shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="h-16 md:h-20 w-auto object-contain"
            />
          </div>

          {/* Right Menu - Takes up 1/3 of space */}
          <div className="hidden md:flex flex-1 gap-8 justify-end font-medium text-sm uppercase tracking-widest text-emerald-900">
            <a href="#about" className="hover:text-emerald-600 transition">About</a>
            <a href="#contact" className="hover:text-emerald-600 transition">Contact</a>
          </div>

          {/* Mobile Toggle (Optional: Add a Hamburger icon here for small screens) */}
        </div>
     </nav>

      {/* Hero */}
      {/* <section className="h-[90vh] flex items-center px-6 md:px-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-6 text-[#1F3D2B]">
            India’s First Durian Farm
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Showcasing 42 of the world’s finest varieties in a living ecosystem
            where agriculture meets experience.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#1F3D2B] text-white px-6 py-3 rounded-xl hover:scale-105 transition">
              Explore Experiences
            </button>
            <button className="border border-[#1F3D2B] px-6 py-3 rounded-xl hover:bg-[#1F3D2B] hover:text-white transition">
              Book Visit
            </button>
          </div>
        </div>
      </section> */}
      <section className="relative h-screen flex items-center px-6 md:px-16 overflow-hidden">
  {/* Background Image */}
  <div className="absolute inset-0 z-0">
    <img src={bg} alt="Farm" className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
  </div>

  <div className="relative z-10 max-w-3xl">
    <span className="text-emerald-700 font-bold tracking-widest uppercase text-sm mb-4 block">
      Kanjirapally, Kerala
    </span>
    <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 text-emerald-950">
      India’s First <br /> <span className="text-emerald-700">Durian Farm</span>
    </h1>
    {/* ... rest of content */}
  </div>
</section>

      {/* Intro */}
      <section className="py-24 text-center max-w-3xl mx-auto px-6">
        <p className="text-xl text-gray-700 leading-relaxed">
          Spread across 8.5 acres in Kanjirapally, Jacob’s Durian Farm is home to
          over 190 durian trees and a thriving ecosystem of tropical fruits.
        </p>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 md:px-16 pb-24">
        {["190+ Trees", "42 Varieties", "8.5 Acres", "Curated Experiences"].map((item, i) => (
          <div
            key={i}
            className="p-8 rounded-2xl text-center bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-2xl font-semibold text-[#1F3D2B]">{item}</h3>
          </div>
        ))}
      </section>

      {/* Experiences */}
      <section id="experiences" className="px-6 md:px-16 py-24">
        <h2 className="text-3xl md:text-4xl font-semibold mb-16 text-center text-[#1F3D2B]">
          Curated Experiences
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {["Durian Immersion", "Harvest Table", "Canopy Retreat"].map((exp, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white shadow-sm hover:shadow-lg transition overflow-hidden"
            >
              {/* Placeholder block instead of image */}
              <div className="h-56 bg-gradient-to-br from-[#1F3D2B]/20 to-[#C8A96A]/20"></div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-[#1F3D2B]">
                  {exp}
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  A curated farm experience blending nature, taste, and learning.
                </p>
                <button className="text-[#1F3D2B] font-medium hover:underline">
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1F3D2B] text-white text-center py-24 px-6">
        <h2 className="text-3xl md:text-4xl mb-6">
          Step into a living landscape
        </h2>
        <button className="bg-[#C8A96A] text-black px-8 py-3 rounded-xl hover:scale-105 transition">
          Book Your Experience
        </button>
      </section>

      {/* Booking */}
      <section id="booking" className="py-24 px-6 md:px-16 max-w-xl mx-auto">
        <h2 className="text-3xl mb-10 text-center text-[#1F3D2B]">
          Plan Your Visit
        </h2>
        <form className="space-y-5 bg-white p-8 rounded-2xl shadow-sm">
          <input
            placeholder="Name"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F3D2B]"
          />
          <input
            placeholder="Email"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F3D2B]"
          />
          <input
            placeholder="Phone"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F3D2B]"
          />
          <textarea
            placeholder="Message"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F3D2B]"
          />
          <button className="w-full bg-[#1F3D2B] text-white py-3 rounded-xl hover:scale-105 transition">
            Submit
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-white text-center py-8 border-t">
        <p className="text-sm text-gray-500">
          © 2026 Jacob's Durian Farm
        </p>
      </footer>
    </div>
  );
}
