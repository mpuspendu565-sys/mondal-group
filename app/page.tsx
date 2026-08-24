'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Headphones,
  Hammer,
  Home,
  Instagram,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Truck,
  Users,
  X,
  Youtube,
} from 'lucide-react';

type Material = {
  name: string;
  image: string;
};

type Step = {
  icon: typeof Phone;
  title: string;
  text: string;
};

type PackageType = {
  name: string;
  color: 'green' | 'blue' | 'purple';
  desc: string;
  price: string;
  badge?: string;
  items: string[];
};

const materials: Material[] = [
  {
    name: 'Cement',
    image: '/images/materials/cement.jpg',
  },
  {
    name: 'TMT / Rod',
    image: '/images/materials/tmt.jpg',
  },
  {
    name: 'Bricks & Blocks',
    image: '/images/materials/bricks.jpg',
  },
  {
    name: 'Sand & Aggregates',
    image: '/images/materials/sand.jpg',
  },
  {
    name: 'Tiles & Marble',
    image: '/images/materials/tiles.jpg',
  },
  {
    name: 'Paints',
    image: '/images/materials/paints.jpg',
  },
  {
    name: 'Sanitary',
    image: '/images/materials/sanitary.jpg',
  },
  {
    name: 'Electrical',
    image: '/images/materials/electrical.jpg',
  },
  {
    name: 'Doors & Windows',
    image: '/images/materials/doors-windows.jpg',
  },
];

const steps: Step[] = [
  {
    icon: Phone,
    title: 'Consult',
    text: 'Share your requirements',
  },
  {
    icon: FileText,
    title: 'Plan & Estimate',
    text: 'We plan and provide best estimate',
  },
  {
    icon: FileText,
    title: 'Confirm & Book',
    text: 'Confirm the estimate and book',
  },
  {
    icon: Hammer,
    title: 'Construction',
    text: 'We start construction with quality',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Check',
    text: 'Regular quality checks at every step',
  },
  {
    icon: Home,
    title: 'Handover',
    text: 'On-time delivery with satisfaction',
  },
];

const packages: PackageType[] = [
  {
    name: 'BASIC',
    color: 'green',
    desc: 'Quality construction with standard finishing',
    price: '₹1,799 / Sq. Ft.',
    items: [
      'Standard Quality Materials',
      'RCC Structure',
      'Standard Tiles & Fittings',
      'Emulsion Paint',
      'Timely Delivery',
    ],
  },
  {
    name: 'PREMIUM',
    color: 'blue',
    desc: 'Better materials with premium finishing',
    price: '₹2,199 / Sq. Ft.',
    badge: 'Most Chosen',
    items: [
      'Premium Quality Materials',
      'Designer Tiles & Fittings',
      'POP & False Ceiling',
      'Premium Paints',
      'Timely Delivery',
    ],
  },
  {
    name: 'LUXURY',
    color: 'purple',
    desc: 'Luxury living with best-in-class finishes',
    price: '₹2,899 / Sq. Ft.',
    items: [
      'Top Quality Materials',
      'Italian Marble & Premium Fittings',
      'Modular Kitchen',
      'Luxury Paints & Textures',
      'Timely Delivery',
    ],
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [consult, setConsult] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const openConsultation = () => {
    setConsult(true);
    closeMenu();
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <div className="top-left">◉ Building Dreams. Delivering Trust.</div>

        <div className="top-right">
          <span>
            <Mail size={13} />
            <a href="mailto:mondalgroupofconstruction@gmail.com">
              mondalgroupofconstruction@gmail.com
            </a>
          </span>

          <i />

          <span>
            <Phone size={13} />
            <a href="tel:+919800274649">
              +91 98002 74649
            </a>
          </span>

          <i />

          <span>
            <Phone size={13} />
            <a href="tel:+918116681981">
              +91 81166 81981
            </a>
          </span>

          <i />

          <span>f</span>
          <Instagram size={14} />
          <Youtube size={14} />
          <span>◉</span>
        </div>
      </div>

      {/* HEADER */}
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <div className="logo-mark">
            <span />
          </div>

          <div>
            <strong>MONDAL</strong>
            <small>GROUP OF CONSTRUCTION</small>
          </div>
        </a>

        <button
          type="button"
          className="mobile-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'open' : ''}>
          <a className="active" href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About Us
          </a>

          <a href="#services" onClick={closeMenu}>
            Services <ChevronDown size={13} />
          </a>

          <a href="#materials" onClick={closeMenu}>
            Materials
          </a>

          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>

          <a href="#packages" onClick={closeMenu}>
            Packages
          </a>

          <a href="#loan" onClick={closeMenu}>
            Loan
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact Us
          </a>

          <button type="button" onClick={openConsultation}>
            Get Free Consultation
          </button>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="hero-overlay" />

          <div className="hero-content">
            <p className="eyebrow">COMPLETE HOME SOLUTIONS</p>

            <h1>
              Build Your <em>Dream Home</em> With Mondal Group of Construction
            </h1>

            <p>
              From construction materials and complete home solutions to
              financing support — everything you need, under one roof.
            </p>

            <div className="hero-buttons">
              <button type="button" onClick={openConsultation}>
                Start Your Project <ArrowRight />
              </button>

              <a href="#materials">
                Explore Materials <ArrowRight />
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="service-cards" id="services">
          <ServiceCard
            icon={<Home />}
            title="1. Full Home Furniture"
            text="Complete home furniture and interior solutions for a stylish and comfortable living."
            link="Explore Furniture"
            tone="orange"
          />

          <ServiceCard
            icon={<Truck />}
            title="2. Building Material Quick Supply"
            text="Top quality building materials delivered quickly to your construction site."
            link="Shop Material"
            tone="blue"
          />

          <ServiceCard
            icon={<Landmark />}
            title="3. Loan for Building Your Dream"
            text="Easy financing options to help you build your dream home without stress."
            link="Check Loan Options"
            tone="green"
          />
        </section>

        {/* TRUST */}
        <section className="trust-strip">
          <Trust
            icon={<Award />}
            big="15+"
            text="Years"
            sub="of Experience"
          />

          <Trust
            icon={<Users />}
            big="1200+"
            text="Happy Customers"
          />

          <Trust
            icon={<ShieldCheck />}
            big=""
            text="Quality"
            sub="Assurance"
          />

          <Trust
            icon={<Clock3 />}
            big=""
            text="On-Time"
            sub="Delivery"
          />

          <Trust
            icon={<Headphones />}
            big="24/7"
            text="Customer Support"
          />
        </section>

        {/* MATERIALS */}
        <section className="section" id="materials">
          <SectionTitle title="TOP QUALITY BUILDING MATERIALS" />

          <div className="materials-grid">
            {materials.map((material) => (
              <a
                className="material"
                href="#contact"
                key={material.name}
              >
                <img
                  src={material.image}
                  alt={material.name}
                  loading="lazy"
                />

                <b>{material.name}</b>
              </a>
            ))}
          </div>

          <button
            type="button"
            className="orange-btn"
            onClick={openConsultation}
          >
            Explore All Materials <ArrowRight />
          </button>
        </section>

        {/* PACKAGES */}
        <section className="section packages" id="packages">
          <SectionTitle title="OUR CONSTRUCTION PACKAGES" />

          <div className="package-grid">
            {packages.map((pkg) => (
              <div
                className={`package ${pkg.color}`}
                key={pkg.name}
              >
                {pkg.badge && (
                  <span className="ribbon">{pkg.badge}</span>
                )}

                <h3>{pkg.name}</h3>

                <p>{pkg.desc}</p>

                <ul>
                  {pkg.items.map((item) => (
                    <li key={item}>
                      <CheckCircle2 />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="price">
                  <small>Starting From</small>
                  <strong>{pkg.price}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section how">
          <SectionTitle title="HOW IT WORKS" />

          <div className="steps">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="step" key={step.title}>
                  <div className="step-icon">
                    <Icon />
                  </div>

                  <b>
                    {index + 1}. {step.title}
                  </b>

                  <p>{step.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="cta" id="projects">
          <div className="cta-photo" />

          <div>
            <h2>Ready to Build Your Dream Home?</h2>

            <strong>Book Your Free Consultation Today!</strong>
          </div>

          <button type="button" onClick={openConsultation}>
            Book Free Consultation <ArrowRight />
          </button>

          <a href="tel:+919876543210">
            <Phone />
            +91 98765 43210
          </a>
        </section>

        {/* ANCHORS */}
        <section className="hidden-anchor" id="about" />
        <section className="hidden-anchor" id="loan" />
      </main>

      {/* FOOTER */}
      <footer id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand light" href="#home">
              <div className="logo-mark">
                <span />
              </div>

              <div>
                <strong>MONDAL</strong>
                <small>GROUP OF CONSTRUCTION</small>
              </div>
            </a>

            <p>
              We are committed to providing the best construction, material
              supply, furniture and financing solutions for your dream home.
            </p>

            <div className="socials">
              <span>f</span>
              <Instagram />
              <Youtube />
              <span>◉</span>
            </div>
          </div>

          <FooterCol
            title="Quick Links"
            links={[
              'Home',
              'About Us',
              'Services',
              'Materials',
              'Projects',
              'Contact Us',
            ]}
          />

          <FooterCol
            title="Our Services"
            links={[
              'Full Home Construction',
              'Interior & Furniture',
              'Building Material Supply',
              'Architecture & Design',
              'Renovation Works',
              'Loan Assistance',
            ]}
          />

          <FooterCol
            title="Materials"
            links={[
              'Cement',
              'TMT / Rod',
              'Tiles / Marble',
              'Paints',
              'Sanitary',
              'View All',
            ]}
          />

          <div className="contact-col">
            <h4>Contact Us</h4>

            <p>
              <MapPin />
              Haldia, West Bengal, India,
              <br />721635
            </p>

            <p>
    <Phone />
    <a href="tel:+919800274649">
      +91 98002 74649
    </a>
  </p>

  <p>
    <Phone />
    <a href="tel:+918116681981">
      +91 81166 81981
    </a>
  </p>

  <p>
    <Mail />
    <a href="mailto:mondalgroupofconstruction@gmail.com">
      mondalgroupofconstruction@gmail.com
    </a>
  </p>

            <p>◎ mondalgroupofconstruction</p>
          </div>
        </div>

        <div className="copyright">
          <span>
            © 2024 Mondal Group of Construction. All Rights Reserved.
          </span>

          <span>
            Terms & Conditions &nbsp; | &nbsp; Privacy Policy
          </span>
        </div>
      </footer>

      {/* CONSULTATION MODAL */}
      {consult && (
        <div
          className="modal-backdrop"
          onClick={() => setConsult(false)}
        >
          <div
            className="modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="close"
              aria-label="Close consultation form"
              onClick={() => setConsult(false)}
            >
              <X />
            </button>

            <h2>Get Free Consultation</h2>

            <p>
              Tell us about your dream home and our team will contact you.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();

                setConsult(false);

                alert(
                  'Thank you! We will contact you shortly.'
                );
              }}
            >
              <input
                required
                name="name"
                placeholder="Your Name"
              />

              <input
                required
                name="phone"
                type="tel"
                placeholder="Phone Number"
              />

              <input
                required
                name="email"
                type="email"
                placeholder="Email Address"
              />

              <select
                required
                name="service"
                defaultValue=""
              >
                <option value="" disabled>
                  Choose Service
                </option>

                <option value="construction">
                  Home Construction
                </option>

                <option value="materials">
                  Building Materials
                </option>

                <option value="furniture">
                  Furniture & Interior
                </option>

                <option value="loan">
                  Home Loan Assistance
                </option>
              </select>

              <textarea
                name="message"
                placeholder="Tell us about your project"
              />

              <button
                className="orange-btn"
                type="submit"
              >
                Submit Request <ArrowRight />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

/* =========================================================
   SERVICE CARD
========================================================= */

function ServiceCard({
  icon,
  title,
  text,
  link,
  tone,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  link: string;
  tone: string;
}) {
  return (
    <div className={`service-card ${tone}`}>
      <div className="service-icon">{icon}</div>

      <div>
        <h3>{title}</h3>

        <p>{text}</p>

        <a href="#contact">
          {link} <ArrowRight />
        </a>
      </div>
    </div>
  );
}

/* =========================================================
   TRUST ITEM
========================================================= */

function Trust({
  icon,
  big,
  text,
  sub,
}: {
  icon: ReactNode;
  big: string;
  text: string;
  sub?: string;
}) {
  return (
    <div className="trust">
      <span>{icon}</span>

      <div>
        {big && <b>{big}</b>}

        <strong>{text}</strong>

        {sub && <small>{sub}</small>}
      </div>
    </div>
  );
}

/* =========================================================
   SECTION TITLE
========================================================= */

function SectionTitle({
  title,
}: {
  title: string;
}) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      <span />
    </div>
  );
}

/* =========================================================
   FOOTER COLUMN
========================================================= */

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>

      {links.map((link) => (
        <a href="#contact" key={link}>
          {link}
        </a>
      ))}
    </div>
  );
}