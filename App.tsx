import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  Menu, 
  X, 
  ArrowRight, 
  Instagram, 
  Facebook, 
  Linkedin,
  Stethoscope,
  ShieldCheck,
  Users,
  Heart,
  Award,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Icons ---

const WhatsAppIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="currentColor" 
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Sparkles size={24} />
          </div>
          <span className="text-xl font-display font-bold text-primary tracking-tight">
            OrthDent<span className="text-teal">Spa</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-teal transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-gray-700 py-2 border-b border-gray-50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-primary text-white px-6 py-4 rounded-xl text-center font-bold mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Appointment
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-soft-blue/30 -skew-x-12 translate-x-1/4 -z-10 rounded-l-[100px]" />
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-secondary/20 blur-3xl rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-soft-blue px-4 py-2 rounded-full shadow-sm mb-6">
            <Star className="text-yellow-400 fill-yellow-400" size={16} />
            <span className="text-sm font-semibold text-gray-700">4.8 Rating (96+ Reviews)</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 leading-[1.1] mb-6">
            Advanced <span className="text-primary">Orthodontic</span> Care for a Perfect Smile
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
            Specialized in Braces, Aligners, and Complete Oral Care in Indore. Crafting confident smiles with precision & care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-teal transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group"
            >
              Book Appointment
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:09960915630" 
              className="bg-white text-primary border-2 border-primary/10 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-soft-blue/30 transition-all flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://picsum.photos/seed/dentist-clinic/800/1000" 
              alt="Happy patient at Dr. Shreya's OrthDentSpa" 
              className="w-full h-auto object-cover aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 z-20 glass p-6 rounded-3xl shadow-xl max-w-[240px]"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <CheckCircle2 size={24} />
              </div>
              <span className="font-bold text-gray-800">Expert Care</span>
            </div>
            <p className="text-sm text-gray-600">Specialized orthodontic treatments tailored for you.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  const stats = [
    { label: "Google Rating", value: "4.8 ⭐", icon: Star },
    { label: "Happy Patients", value: "96+", icon: Users },
    { label: "Women Owned", value: "Clinic", icon: Heart },
    { label: "LGBTQ+ Friendly", value: "Safe Space", icon: ShieldCheck },
  ];

  return (
    <section className="bg-white py-12 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 bg-soft-blue/50 rounded-2xl flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                <stat.icon size={24} />
              </div>
              <div className="text-xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/orthodontist/800/800" 
              alt="Dr. Shreya at her clinic" 
              className="rounded-[40px] shadow-xl w-full"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-teal/10 rounded-full blur-2xl -z-10" />
          </div>
        </div>
        <div className="order-1 md:order-2">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">About Our Clinic</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6 leading-tight">
            Crafting Confident Smiles with Precision & Care
          </h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            At Dr. Shreya's OrthDentSpa, we believe that a beautiful smile is the foundation of confidence. Led by Dr. Shreya, our clinic specializes in advanced orthodontic treatments, including modern braces and clear aligners.
          </p>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            We've created a warm, patient-friendly environment where professional expertise meets compassionate care. Whether you're looking for a complete smile makeover or routine dental maintenance, our team is dedicated to providing the highest quality of service in Indore.
          </p>
          <ul className="space-y-4 mb-10">
            {[
              "Specialized Orthodontic Expertise",
              "Modern, Comfortable Environment",
              "Patient-Centric Approach",
              "Advanced Digital Treatment Planning"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <CheckCircle2 size={16} />
                </div>
                {item}
              </li>
            ))}
          </ul>
          <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
            Learn more about our treatments <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Braces Treatment",
      desc: "Traditional and modern braces options to correct alignment and bite issues effectively.",
      icon: Award
    },
    {
      title: "Clear Aligners",
      desc: "Discreet, removable aligners for a comfortable and invisible teeth straightening experience.",
      icon: Sparkles
    },
    {
      title: "Teeth Cleaning & Whitening",
      desc: "Professional scaling and advanced whitening treatments for a brighter, healthier smile.",
      icon: ShieldCheck
    },
    {
      title: "Root Canal Treatment",
      desc: "Painless and precise endodontic care to save damaged teeth and relieve pain.",
      icon: Stethoscope
    },
    {
      title: "Smile Makeover",
      desc: "Comprehensive aesthetic treatments designed to transform your smile completely.",
      icon: Heart
    },
    {
      title: "General Dentistry",
      desc: "Routine checkups, fillings, and essential oral care for the whole family.",
      icon: Users
    }
  ];

  return (
    <section id="services" className="bg-soft-blue/20 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Comprehensive Dental Solutions
          </h2>
          <p className="text-lg text-gray-600">
            From specialized orthodontics to general oral health, we provide a full range of services to keep your smile healthy and beautiful.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-soft-blue/50 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
              <a href="#contact" className="text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                Book Now <ArrowRight size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const points = [
    { title: "Experienced Orthodontic Care", desc: "Years of specialized expertise in complex alignment cases." },
    { title: "Advanced Treatment Techniques", desc: "Using the latest digital tools and modern dental technology." },
    { title: "Friendly & Professional Staff", desc: "A team dedicated to making your visit comfortable and pleasant." },
    { title: "Comfortable Clinic Environment", desc: "A relaxing, spa-like atmosphere for a stress-free experience." },
    { title: "High Patient Satisfaction", desc: "Consistently rated 4.8+ stars by our happy patients in Indore." },
  ];

  return (
    <section className="section-padding">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-8">
            The Best Care for Your Smile
          </h2>
          <div className="space-y-8">
            {points.map((point, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-teal/10 rounded-full flex items-center justify-center text-teal">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{point.title}</h4>
                  <p className="text-gray-600">{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://picsum.photos/seed/dental-tech/800/1000" 
            alt="Advanced dental technology" 
            className="rounded-[40px] shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Rahul Sharma",
      text: "My aligner treatment experience was excellent. Dr. Shreya is very professional and explained everything clearly. Highly recommended!",
      rating: 5
    },
    {
      name: "Priya Verma",
      text: "Very professional staff and positive clinic environment. I was nervous about my root canal, but they made it completely painless.",
      rating: 5
    },
    {
      name: "Ankit Gupta",
      text: "Best place in town for braces. The results are amazing and the staff is very friendly. The clinic is always clean and modern.",
      rating: 5
    }
  ];

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            What Our Patients Say
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex flex-col">
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-lg text-gray-700 italic mb-8 flex-grow">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-soft-blue rounded-full flex items-center justify-center text-primary font-bold text-lg">
                  {review.name[0]}
                </div>
                <span className="font-bold text-gray-900">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a 
            href="https://www.google.com/maps" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gray-600 font-medium hover:text-primary transition-colors"
          >
            Read more reviews on Google <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://picsum.photos/seed/clinic-1/600/600",
    "https://picsum.photos/seed/clinic-2/600/600",
    "https://picsum.photos/seed/clinic-3/600/600",
    "https://picsum.photos/seed/clinic-4/600/600",
    "https://picsum.photos/seed/clinic-5/600/600",
    "https://picsum.photos/seed/clinic-6/600/600",
  ];

  return (
    <section id="gallery" className="section-padding">
      <div className="text-center mb-16">
        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Gallery</span>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
          Our Clinic & Transformations
        </h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
        {images.map((src, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 1.02 }}
            className="rounded-3xl overflow-hidden shadow-md aspect-square"
          >
            <img 
              src={src} 
              alt={`Clinic gallery ${idx + 1}`} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="bg-primary py-24 text-white overflow-hidden relative">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border-4 border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
              Ready for a <span className="text-secondary">Perfect</span> Smile?
            </h2>
            <p className="text-xl text-soft-blue mb-12 max-w-md">
              Book your appointment today and take the first step towards a more confident you.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Call Us</h4>
                  <a href="tel:09960915630" className="text-2xl font-display font-bold hover:text-secondary transition-colors">
                    099609 15630
                  </a>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Visit Us</h4>
                  <p className="text-soft-blue leading-relaxed">
                    Mangalam Pearl, 205-206, Curewell Hospital Rd,<br />
                    New Palasia, Indore, MP 452001
                  </p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Working Hours</h4>
                  <p className="text-soft-blue">
                    Mon – Sat: 10:30 AM – 8:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-[40px] p-8 md:p-12 text-gray-900 shadow-2xl">
            <h3 className="text-3xl font-display font-bold mb-8 text-center">Book Appointment</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Phone Number</label>
                  <input type="tel" placeholder="099609 15630" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Service Interested In</label>
                <select className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none">
                  <option>Braces Treatment</option>
                  <option>Clear Aligners</option>
                  <option>Teeth Cleaning</option>
                  <option>Smile Makeover</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Message (Optional)</label>
                <textarea rows={3} placeholder="Tell us about your dental concerns..." className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-primary/20 hover:bg-teal transition-all active:scale-[0.98]">
                Submit Request
              </button>
              <p className="text-center text-sm text-gray-400">
                We'll call you back within 24 hours to confirm.
              </p>
            </form>
          </div>
        </div>
        
        {/* Map Embed */}
        <div className="mt-24 rounded-[40px] overflow-hidden h-[400px] shadow-2xl border-8 border-white/10">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2920.827144330722!2d75.88175911903117!3d22.727812018856504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd3be730bd7b%3A0x966c0c93471e197e!2sDr.Shreya&#39;s%20OrthDentSpa!5e0!3m2!1sen!2sin!4v1774767642682!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          ></iframe>  
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Patient Gallery', href: '#gallery' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                <Sparkles size={24} />
              </div>
              <span className="text-xl font-display font-bold text-primary tracking-tight">
                OrthDent<span className="text-teal">Spa</span>
              </span>
            </div>
            <p className="text-gray-500 leading-relaxed mb-8">
              Crafting confident smiles with precision & care. Indore's leading destination for advanced orthodontic treatments.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Our Services</h4>
            <ul className="space-y-4">
              {['Braces Treatment', 'Clear Aligners', 'Teeth Whitening', 'Smile Makeover', 'General Dentistry'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-primary transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-gray-500 mb-6">Get dental health tips and special offers directly in your inbox.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl flex-grow focus:outline-none focus:ring-2 focus:ring-primary/20" />
              <button className="bg-primary text-white p-3 rounded-xl hover:bg-teal transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-50 flex flex-col md:row items-center justify-between gap-6 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Dr. Shreya's OrthDentSpa. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        <a 
          href="https://wa.me/919960915630" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
          title="WhatsApp Us"
        >
          <WhatsAppIcon size={28} />
        </a>
        <a 
          href="tel:09960915630" 
          className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95 md:hidden"
          title="Call Us"
        >
          <Phone size={28} />
        </a>
      </div>
    </div>
  );
}
