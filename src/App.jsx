import React, { useState, useRef } from 'react';
import emailjs from "@emailjs/browser";
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import ScrollToTop from "./ScrollToTop";
import logo from "./assets/hephatek-logo.jpg";
import aboutImg from "./assets/About Section.jpg";
import generalConstruction from "./assets/General_House_Construction.jpg";
import projectFacilitation from "./assets/Project_Facilitation.jpg";
import epoxyFlooring from "./assets/Epoxy_Flooring.jpg";
import paving from "./assets/Paving_&_Pavements.jpg";
import tiling from "./assets/Tiling_&_Interior_Detailing.jpg";
import gamazine from "./assets/Gamazine Painting & Decor.jpg";
import screenWalls from "./assets/Screen_Walls_&_Styling.jpg";
import acoustic from "./assets/Acoustic_Treatments.jpg";
import interiorFinishes from "./assets/Interior_Finishes.jpg";
import spaceOptimization from "./assets/Space_Optimization.jpg";
import villa from "./assets/Modern_Villa_Finish.jfif";

export default function App() {
  return (
    <BrowserRouter>
      <div className="font-sans text-gray-800 bg-gray-50 min-h-screen selection:bg-yellow-500 selection:text-white flex flex-col">
        <ScrollToTop />
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <a
          href="https://wa.me/26774878960?text=Hi%20Hephatek%20Builders,%20I%20would%20like%20a%20construction%20quote."
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 group"
        >
          <div className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-xl transition-all duration-300">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              className="w-6 h-6 fill-current"
            >
              <path d="M16.004 3C9.373 3 4 8.372 4 15.002c0 2.648.86 5.1 2.32 7.092L4 29l7.104-2.26a11.96 11.96 0 004.9 1.042h.005C22.63 27.782 28 22.41 28 15.78 28 9.15 22.63 3 16.004 3zm0 21.78h-.004a9.74 9.74 0 01-4.96-1.36l-.356-.21-4.22 1.342 1.38-4.104-.232-.37a9.76 9.76 0 01-1.5-5.076c0-5.4 4.39-9.79 9.792-9.79 5.4 0 9.79 4.39 9.79 9.79 0 5.4-4.39 9.79-9.79 9.79zm5.37-7.33c-.294-.148-1.74-.858-2.01-.955-.27-.098-.467-.148-.664.147-.196.294-.762.955-.934 1.152-.172.196-.344.22-.638.074-.294-.147-1.24-.457-2.362-1.458-.873-.78-1.463-1.742-1.635-2.036-.172-.295-.018-.455.13-.603.134-.133.295-.344.442-.516.148-.172.197-.295.295-.49.098-.196.05-.37-.025-.516-.074-.147-.664-1.602-.91-2.197-.24-.576-.484-.498-.664-.507l-.565-.01c-.196 0-.516.074-.787.37-.27.295-1.033 1.01-1.033 2.463 0 1.452 1.058 2.853 1.205 3.05.147.196 2.08 3.18 5.04 4.46.705.304 1.254.485 1.683.62.707.225 1.35.193 1.86.117.567-.085 1.74-.71 1.986-1.396.245-.686.245-1.274.172-1.397-.074-.123-.27-.197-.565-.344z" />
            </svg>

            <span className="hidden sm:inline font-semibold">
              Chat With Us
            </span>
          </div>
        </a>

      </div>
    </BrowserRouter>
  );
}

// --- PAGES ---

function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <section className="py-20 bg-gray-900 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">Ready to transform your space?</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Discover our full range of interior upgrades, acoustic treatments, and construction solutions.</p>
        <Link to="/services" className="inline-block bg-[#eab308] hover:bg-yellow-500 text-gray-900 font-bold px-8 py-3.5 rounded-md transition shadow-md">
          VIEW ALL SERVICES
        </Link>
      </section>
    </>
  );
}

function ServicesPage() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-gray-900 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Our Services</h1>
        <p className="text-[#eab308] font-medium mt-4 uppercase tracking-widest text-sm">Comprehensive Construction & Design</p>
      </div>
      <ServicesSection />
    </div>
  );
}

function AboutPage() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-gray-900 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">About HephaTek</h1>
        <p className="text-[#eab308] font-medium mt-4 uppercase tracking-widest text-sm">Building with Precision & Passion</p>
      </div>
      <AboutSection />
    </div>
  );
}

function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residential', 'Commercial', 'Flooring', 'Finishes'];

  const projects = [
    { title: "Modern Villa Finish", category: "Residential", img: villa },
    { title: "Corporate Acoustic Studio", category: "Commercial", img: acoustic },
    { title: "Industrial Epoxy Hall", category: "Flooring", img: epoxyFlooring },
    { title: "Gaborone Office Optimization", category: "Commercial", img: spaceOptimization },
    { title: "Luxury Tiling Project", category: "Finishes", img: interiorFinishes },
    { title: "Screen Wall Security Build", category: "Residential", img: screenWalls },
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="animate-in fade-in duration-500 pb-24">
      <div className="bg-gray-900 py-16 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Project Gallery</h1>
        <p className="text-[#eab308] font-medium mt-4 uppercase tracking-widest text-sm">Our Work in Action</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-bold transition ${filter === cat ? 'bg-[#eab308] text-gray-900' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#eab308]'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl shadow-lg bg-white h-80">
              <img src={`${proj.img}?auto=format&fit=crop&w=800&q=80`} alt={proj.title} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/20 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 p-6">
                <span className="text-[#eab308] text-xs font-bold uppercase tracking-widest">{proj.category}</span>
                <h4 className="text-white text-xl font-bold mt-1">{proj.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_z58yc5f",
        "template_t91pacq",
        form.current,
        "s77-l5ZZ7rBlHySd8"
      )
      .then(
        () => {
          setLoading(false);
          setSuccess(true);
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          setLoading(false);
        }
      );
  };

  return (
    <div className="animate-in fade-in duration-500 pb-24">
      <div className="bg-gray-900 py-16 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">
          Contact Us
        </h1>
        <p className="text-[#eab308] font-medium mt-4 uppercase tracking-widest text-sm">
          Let's Build Something Great
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-16">
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Have a project in mind? Our team is ready to help you build it.
          </p>

          <div className="space-y-4 text-gray-700">
            <p><strong>Location:</strong> Gaborone, Botswana</p>
            <p><strong>Phone:</strong> +267 74 878 960</p>
            <p><strong>Email:</strong> hephatekbuilders@gmail.com</p>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="from_name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#eab308] focus:ring-2 focus:ring-yellow-200 outline-none transition"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="reply_to"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#eab308] focus:ring-2 focus:ring-yellow-200 outline-none transition"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                name="message"
                rows="4"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#eab308] focus:ring-2 focus:ring-yellow-200 outline-none transition"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#eab308] hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-lg transition shadow-lg text-lg"
            >
              {loading ? "Sending..." : "SEND MESSAGE"}
            </button>

            {success && (
              <p className="text-green-600 font-medium text-center">
                Message sent successfully! We’ll get back to you shortly.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}


// --- COMPONENTS ---

function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path
    ? "text-gray-900 font-bold border-b-2 border-[#eab308]"
    : "hover:text-[#eab308] transition text-gray-600";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="Hephatek Builders Logo"
            className="h-16 w-auto object-contain"
          />
        </Link>
        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link to="/" className={isActive("/")}>Home</Link>
          <Link to="/about" className={isActive("/about")}>About Us</Link>
          <Link to="/services" className={isActive("/services")}>Services</Link>
          <Link to="/projects" className={isActive("/projects")}>Projects</Link>
          <Link to="/contact" className={isActive("/contact")}>Contact Us</Link>
        </div>
        <a
          href="https://wa.me/26774878960?text=Hi%20Hephatek%20Builders,%20I%20would%20like%20a%20construction%20quote."
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#eab308] hover:bg-yellow-500 text-gray-900 font-bold px-6 py-2.5 rounded-md transition shadow-md"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            className="w-5 h-5 fill-current"
          >
            <path d="M16.004 3C9.373 3 4 8.372 4 15.002c0 2.648.86 5.1 2.32 7.092L4 29l7.104-2.26a11.96 11.96 0 004.9 1.042h.005C22.63 27.782 28 22.41 28 15.78 28 9.15 22.63 3 16.004 3zm0 21.78h-.004a9.74 9.74 0 01-4.96-1.36l-.356-.21-4.22 1.342 1.38-4.104-.232-.37a9.76 9.76 0 01-1.5-5.076c0-5.4 4.39-9.79 9.792-9.79 5.4 0 9.79 4.39 9.79 9.79 0 5.4-4.39 9.79-9.79 9.79zm5.37-7.33c-.294-.148-1.74-.858-2.01-.955-.27-.098-.467-.148-.664.147-.196.294-.762.955-.934 1.152-.172.196-.344.22-.638.074-.294-.147-1.24-.457-2.362-1.458-.873-.78-1.463-1.742-1.635-2.036-.172-.295-.018-.455.13-.603.134-.133.295-.344.442-.516.148-.172.197-.295.295-.49.098-.196.05-.37-.025-.516-.074-.147-.664-1.602-.91-2.197-.24-.576-.484-.498-.664-.507l-.565-.01c-.196 0-.516.074-.787.37-.27.295-1.033 1.01-1.033 2.463 0 1.452 1.058 2.853 1.205 3.05.147.196 2.08 3.18 5.04 4.46.705.304 1.254.485 1.683.62.707.225 1.35.193 1.86.117.567-.085 1.74-.71 1.986-1.396.245-.686.245-1.274.172-1.397-.074-.123-.27-.197-.565-.344z" />
          </svg>

          WhatsApp Us
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pb-24">
      <div className="relative h-125 md:h-150 w-full">
        <img
          src={villa}
          alt="Modern interior construction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/40"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 -mt-32 md:-mt-48">
        <div className="bg-white rounded-xl shadow-2xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center border-t-4 border-[#eab308]">
          <div className="flex-1">
            <span className="text-[#eab308] font-bold tracking-wider text-sm uppercase bg-yellow-50 px-3 py-1 rounded-sm">
              Modern, Functional Spaces
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">
              Professional Interior Upgrades & Project Facilitation
            </h2>
          </div>
          <div className="flex-1 md:border-l border-gray-200 md:pl-8">
            <p className="text-gray-600 mb-6 leading-relaxed">
              When it comes to elevating your environment, we provide premium acoustic treatments, meticulous finishes, and space optimization tailored to your exact needs.
            </p>
            <Link to="/contact" className="inline-block bg-[#eab308] hover:bg-yellow-500 text-gray-900 font-bold px-8 py-3.5 rounded-md transition shadow-md w-full md:w-auto text-center">
              SCHEDULE A CONSULTATION
            </Link>
          </div>
        </div>
      </div>
    </section>

  );
}


function AboutSection() {
  const [activeAccordion, setActiveAccordion] = useState(0);
  const accordions = [
    { title: "Our Mission", content: "To deliver cutting-edge interior solutions and project facilitation that transform standard rooms into optimized, modern, and highly functional spaces." },
    { title: "Our Vision", content: "To be the leading interior upgrade firm recognized for blending aesthetic finishes with advanced acoustic and spatial treatments." },
    { title: "Our Value", content: "We prioritize precision, durability, and collaboration, working only with vetted local and international partners." }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-3 gap-12 items-center">
        <div>
          <span className="text-[#eab308] font-bold text-sm tracking-wider uppercase mb-2 block">About Us</span>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
            Transforming Spaces with Quality Solutions
          </h3>
          <p className="text-gray-600 mb-8 leading-relaxed">
            From specialized acoustic treatments to complete interior finishes, we treat every project as our own, providing personalized space optimization tailored to meet the unique needs of our clients.
          </p>
          <Link to="/about" className="inline-block bg-[#eab308] text-gray-900 font-bold px-8 py-3 rounded-md hover:bg-yellow-500 transition shadow">
            LEAR MORE
          </Link>
        </div>
        <div className="h-100 rounded-xl overflow-hidden shadow-lg">
          <img
            src={aboutImg}
            alt="Interior finishes"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          {accordions.map((acc, index) => (
            <div key={index} className={`border rounded-lg overflow-hidden transition-all duration-300 ${activeAccordion === index ? 'border-[#eab308] shadow-md' : 'border-gray-200'}`}>
              <button
                className={`w-full px-6 py-4 flex justify-between items-center font-bold text-left transition-colors ${activeAccordion === index ? 'bg-[#eab308] text-gray-900' : 'bg-white text-gray-800 hover:bg-gray-50'}`}
                onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
              >
                {acc.title}
                <span className={`transform transition-transform ${activeAccordion === index ? 'rotate-180' : 'rotate-0'}`}>▼</span>
              </button>
              {activeAccordion === index && (
                <div className="px-6 py-5 bg-white text-gray-600 leading-relaxed">{acc.content}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const services = [
    { id: 0, title: "General Construction", desc: "Comprehensive general construction from foundation to roof.", image: generalConstruction, bullets: ["Ground-Up Building", "Structural Additions", "Turnkey Management"] },
    { id: 1, title: "Project Facilitation", desc: "Comprehensive oversight of your interior projects.", image: projectFacilitation, bullets: ["Timeline Management", "Contractor Vetting", "Budget Oversight"] },
    { id: 2, title: "Epoxy Flooring", desc: "High-performance, seamless epoxy floor coatings.", image: epoxyFlooring, bullets: ["Extreme Durability", "Chemical Resistant", "Multiple Finishes"] },
    { id: 3, title: "Paving & Pavements", desc: "Durable, expertly laid paving solutions.", image: paving, bullets: ["Driveway Design", "Block Paving", "Weather Resistant"] },
    { id: 4, title: "Tiling & Interior Detailing", desc: "Precision tiling services for floors and walls.", image: tiling, bullets: ["Porcelain & Ceramic", "Kitchen & Bathroom", "Geometric Patterns"] },
    { id: 5, title: "Gamazine Painting & Decor", desc: "Premium textured wall coatings.", image: gamazine, bullets: ["Textured Coatings", "Waterproof", "Zero Maintenance"] },
    { id: 6, title: "Screen Walls & Styling", desc: "Custom-built screen and boundary walls.", image: screenWalls, bullets: ["Privacy Walls", "Decorative Screens", "Security Perimeters"] },
    { id: 7, title: "Acoustic Treatments", desc: "Specialized soundproofing and acoustic paneling.", image: acoustic, bullets: ["Soundproofing", "Acoustic Design", "Office Optimization"] },
    { id: 8, title: "Interior Finishes", desc: "Premium detailing for a sophisticated look.", image: interiorFinishes, bullets: ["Wall Coverings", "Custom Flooring", "Architectural Details"] },
    { id: 9, title: "Space Optimization", desc: "Strategic redesign of your existing layout.", image: spaceOptimization, bullets: ["Layout Planning", "Ergonomic Planning", "Storage Solutions"] }
  ];

  const activeService = services[activeTab];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 flex flex-col gap-3 h-112.5 overflow-y-auto pr-3 rounded-xl custom-scrollbar" style={{ scrollbarWidth: 'thin', scrollbarColor: '#eab308 #f3f4f6' }}>
          {services.map((service, index) => (
            <button key={service.id} onClick={() => setActiveTab(index)} className={`px-6 py-5 text-left font-bold rounded-lg transition-all flex items-center gap-4 shrink-0 ${activeTab === index ? 'bg-[#eab308] text-gray-900 shadow-md transform translate-x-1' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#eab308] hover:text-gray-900'}`}>
              <div className={`w-8 h-8 rounded-full flex shrink-0 items-center justify-center ${activeTab === index ? 'bg-white text-yellow-600' : 'bg-gray-100 text-gray-400'}`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" /></svg>
              </div>
              {service.title}
            </button>
          ))}
        </div>
        <div className="lg:col-span-8 bg-white rounded-xl shadow-xl p-8 border border-gray-100 grid md:grid-cols-2 gap-8 items-center min-h-100">
          <div className="h-75 md:h-full rounded-lg overflow-hidden">
            <img src={activeService.image} alt={activeService.title} className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">{activeService.title}</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">{activeService.desc}</p>
            <ul className="space-y-3 mb-8">
              {activeService.bullets.map((bullet, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex shrink-0 items-center justify-center text-xs">✓</span>
                  {bullet}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="inline-block bg-[#eab308] text-gray-900 font-bold px-8 py-3 rounded-md hover:bg-yellow-500 transition shadow">GET A QUOTE</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-4 w-max">
            <div className="w-8 h-8 bg-[#eab308] rounded flex items-center justify-center">
              <img
                src={logo}
                alt="Hephatek Builders Logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">HephaTek Builders</h1>
          </Link>
          <p className="text-gray-400 max-w-sm">Professional construction solutions, specializing in interior upgrades and space optimization.</p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/about" className="hover:text-[#eab308]">About Us</Link></li>
            <li><Link to="/services" className="hover:text-[#eab308]">Our Services</Link></li>
            <li><Link to="/projects" className="hover:text-[#eab308]">Project Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact</h4>
          <ul className="space-y-2">
            <li>Gaborone, Botswana</li>
            <li>+267 74 878 960</li>
            <li>hephatekbuilders@gmail.com</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}