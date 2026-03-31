import React from "react";
import bg from "../image/hero.png";
import logo from "../logo/logo_Edited.png";
// import farmVideo from "../video/farm-tour.mp4"; // Example import

export default function Home() {
  return (
    <div className="font-sans text-stone-900 bg-[#FAF9F6]">
      
      {/* Navbar - Solid Background & Large Logo */}
      <nav className="fixed top-0 w-full bg-emerald-950 text-white z-50 shadow-xl border-b border-emerald-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-16 h-24 md:h-32 flex items-center justify-between">
          
          {/* Left Menu */}
          <div className="hidden md:flex flex-1 gap-10 justify-start text-sm font-bold uppercase tracking-[0.2em]">
            <a href="#home" className="hover:text-emerald-400 transition-colors">Home</a>
            <a href="#experiences" className="hover:text-emerald-400 transition-colors">Experiences</a>
          </div>

          {/* Center Logo - Increased Size */}
          <div className="flex-shrink-0 flex justify-center px-4">
            <img
              src={logo}
              alt="Jacob's Durian Farm"
              className="h-20 md:h-32 w-auto object-contain drop-shadow-md" 
            />
          </div>

          {/* Right Menu */}
          <div className="hidden md:flex flex-1 gap-10 justify-end text-sm font-bold uppercase tracking-[0.2em]">
            <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
            <a href="#booking" className="hover:text-emerald-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Added pt-32 to account for larger navbar */}
      <section id="home" className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={bg} alt="Farm background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 w-full">
          <div className="max-w-2xl">
            <span className="inline-block text-emerald-800 font-bold tracking-[0.3em] uppercase text-xs mb-4">
              Kanjirapally • Kerala
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-emerald-950">
              The King of <br /> 
              <span className="text-emerald-800 italic font-serif">Fruits, Refined.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-700 mb-10 leading-relaxed max-w-lg">
              Experience India's premier durian destination. A sanctuary of 42 rare varieties 
              cultivated with passion and precision.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-emerald-900 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-800 transition shadow-lg">
                Explore The Grove
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="py-24 bg-stone-900 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">A Living Ecosystem</h2>
            <p className="text-emerald-200/60 uppercase tracking-widest font-medium">Take a virtual walk through the farm</p>
          </div>
          
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-video border-4 border-stone-800">
            {/* Replace src with your actual video path */}
            <video 
              className="w-full h-full object-cover"
              controls
              poster={bg} // Uses your hero image as the thumbnail
              playsInline
            >
              <source src="your-video-file.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Durian Trees", val: "190+" },
            { label: "Global Varieties", val: "42" },
            { label: "Pristine Land", val: "8.5 Ac" },
            { label: "The Experience", val: "Unique" }
          ].map((item, i) => (
            <div key={i} className="group p-10 rounded-3xl bg-white border border-stone-200 text-center hover:bg-emerald-900 hover:text-white transition-all duration-500">
              <h3 className="text-4xl font-bold mb-2 transition-colors">{item.val}</h3>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experiences Grid */}
      <section id="experiences" className="bg-emerald-50/50 py-32 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-emerald-950 mb-16 text-center">Farm Experiences</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["Tasting Tours", "Educational Walk", "Farm-Stay"].map((exp, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-4 shadow-sm border border-stone-100">
                <div className="h-64 bg-stone-200 rounded-[2rem] mb-6 overflow-hidden">
                   <div className="w-full h-full bg-emerald-800/10 flex items-center justify-center text-emerald-900 font-bold">Image Placeholder</div>
                </div>
                <div className="px-4 pb-6">
                  <h3 className="text-2xl font-bold mb-3">{exp}</h3>
                  <p className="text-stone-600 mb-6 text-sm leading-relaxed">Discover the complex flavors and agricultural secrets of our world-class durian collection.</p>
                  <button className="text-emerald-900 font-bold border-b-2 border-emerald-900">Learn More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking / Contact */}
      <section id="booking" className="py-32 px-6 md:px-16">
        <div className="max-w-5xl mx-auto bg-emerald-950 rounded-[3rem] p-12 md:p-20 text-white text-center shadow-2xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">Join the Harvest</h2>
          <p className="text-emerald-200 text-lg mb-12 max-w-2xl mx-auto">
            Visits are by appointment only to ensure a curated experience. Reach out to reserve your spot at the table.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input placeholder="Your Email" className="bg-white/10 border border-white/20 px-8 py-4 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-400 md:w-80" />
            <button className="bg-white text-emerald-950 px-10 py-4 rounded-full font-bold hover:bg-emerald-100 transition">
              Request Invite
            </button>
          </div>
        </div>
      </section>

      {/* Simplified Footer */}
      <footer className="py-12 text-center">
        <p className="text-stone-400 text-sm tracking-widest uppercase font-bold">
          © 2026 Jacob's Durian Farm • Kanjirapally, Kerala
        </p>
      </footer>
    </div>
  );
}