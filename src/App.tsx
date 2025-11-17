import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-poppins">
      {/* HEADER */}
      <header className="flex justify-between items-center px-10 py-6 shadow-md bg-green-600 text-white">
        <h1 className="text-3xl font-bold">FarmStack</h1>

        <nav className="flex gap-6 text-lg">
          <a href="#home" className="hover:text-yellow-300">
            Home
          </a>
          <a href="#about" className="hover:text-yellow-300">
            About
          </a>
          <a href="#services" className="hover:text-yellow-300">
            Services
          </a>
          <a href="#team" className="hover:text-yellow-300">
            Team
          </a>

          {/* Drive PDF links */}
          <a
            href="YOUR_STARTUP_PROFILE_DRIVE_LINK"
            target="_blank"
            className="hover:text-yellow-300"
          >
            Startup Profile
          </a>
          <a
            href="https://drive.google.com/file/d/1LQfFzBmSshsfizUavghCnGbs2Ha32r6Q/view?usp=sharing"
            target="_blank"
            className="hover:text-yellow-300"
          >
            Brochure
          </a>

          <a href="#contact" className="hover:text-yellow-300">
            Contact
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center px-10 py-20 bg-gradient-to-r from-green-50 to-green-100"
      >
        <div className="flex-1 pr-10">
          <h2 className="text-5xl font-extrabold text-green-700 mb-5">
            Smart Farming, Simplified.
          </h2>
          <p className="text-lg mb-6">
            FarmStack provides micro-loans, AI-based advisory, cold-buffer
            storage, and buyer assurance to empower India's horticulture
            farmers.
          </p>

          <button className="px-6 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition">
            Learn More
          </button>
        </div>

        <div className="flex-1 mt-10 md:mt-0">
          <div className="w-full h-64 bg-gray-300 rounded-xl flex items-center justify-center">
            <p className="text-gray-600">Promo Video Placeholder</p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="px-10 py-20 text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-6">
          About FarmStack
        </h2>

        <p className="max-w-3xl mx-auto text-lg mb-10">
          FarmStack is a district-level agritech platform transforming
          horticulture farming through micro-loans, AI advisory, mobile
          cold-buffer units, and guaranteed buyer contracts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <div className="p-6 border rounded-xl shadow bg-white">
            <h3 className="text-2xl font-semibold text-green-600 mb-3">
              Vision
            </h3>
            <p>
              To empower India’s farmers through digitization, finance, and
              sustainable market access.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow bg-white">
            <h3 className="text-2xl font-semibold text-green-600 mb-3">
              Mission
            </h3>
            <p>
              To reduce risk and increase profitability by providing accessible,
              affordable, and integrated agritech services.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="px-10 py-20 bg-green-50 text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-10">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="p-6 bg-white border rounded-xl shadow">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              Micro-Loans
            </h3>
            <p>Crop cycle–aligned short-term loans via NBFC partnerships.</p>
          </div>

          <div className="p-6 bg-white border rounded-xl shadow">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              AI Advisory
            </h3>
            <p>Weather alerts, pest prediction, and market insights.</p>
          </div>

          <div className="p-6 bg-white border rounded-xl shadow">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              Cold Buffer Storage
            </h3>
            <p>
              Mobile cold-storage units that reduce spoilage and improve shelf
              life.
            </p>
          </div>

          <div className="p-6 bg-white border rounded-xl shadow">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              Buyer Assurance
            </h3>
            <p>Advance contracts that guarantee buyers before harvest.</p>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="px-10 py-20 text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-10">Our Team</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
          {[
            { name: "Rohit Basak", role: "CEO – Strategy & Partnerships" },
            { name: "Vedant Onkar", role: "CTO – Technology & AI" },
            { name: "Tejas Orke", role: "COO – Operations & Logistics" },
            { name: "Yash Oza", role: "CMO – Marketing & Outreach" },
          ].map((member) => (
            <div
              key={member.name}
              className="p-6 border rounded-xl shadow bg-white"
            >
              <div className="w-32 h-32 bg-gray-300 mx-auto rounded-full mb-4"></div>
              <h3 className="text-xl font-semibold text-green-600">
                {member.name}
              </h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="px-10 py-20 bg-green-100 text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-6">Contact Us</h2>

        <form className="max-w-2xl mx-auto grid grid-cols-1 gap-6 text-left">
          <input placeholder="Your Name" className="p-3 border rounded-lg" />
          <input placeholder="Email" className="p-3 border rounded-lg" />
          <textarea
            placeholder="Message"
            className="p-3 border rounded-lg h-32"
          ></textarea>

          <button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
            Send Message
          </button>
        </form>

        <div className="mt-10 text-lg">
          <p>📧 farmstack.agrotech@gmail.com</p>
          <p>📍 Andheri (W), Mumbai</p>
          <p>📞 +91-9000000000</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center bg-green-700 text-white mt-10">
        © 2025 FarmStack AgroTech Pvt. Ltd.
      </footer>
    </div>
  );
}
