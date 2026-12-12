import React, { useState } from "react";

const photos = {
  hero: "./images/hero-car.jpg",
  changeover: "./images/car-mechanic-worker-repairing-suspension-of-lifted-automobile-at-auto-repair-garage-shop.jpg",
  install: "./images/tire-changer.jpg",
  balance: "./images/inside-a-tire-shop.jpg",
  tires: "./images/dirty-car-tires-stacked-in-front-of-mechanic.jpg",
  liner: "./images/fitted-rubber-mat.jpg",
  interior: "./images/tailored-rubber-mat.jpg",
  cargo: "./images/fitted-rubber-mat.jpg",
};

const services = [
  {
    number: "01",
    title: "Seasonal Changeover",
    description: "A confident switch between winter and summer, timed for the roads ahead.",
    image: photos.changeover,
    alt: "Vehicle raised for professional automotive service",
  },
  {
    number: "02",
    title: "Tire Installation",
    description: "Professional installation to help you get the most from every kilometre.",
    image: photos.install,
    alt: "Tire changing equipment in an automotive shop",
  },
  {
    number: "03",
    title: "Wheel Balancing",
    description: "A smoother ride starts with careful, precise wheel balancing.",
    image: photos.balance,
    alt: "Wheel balancing equipment in an automotive shop",
  },
  {
    number: "04",
    title: "Tire Sales",
    description: "Explore tire options for your vehicle, driving style and season.",
    image: photos.tires,
    alt: "Close-up of automotive tires",
  },
];

const productCards = [
  {
    name: "Front & Rear Set",
    type: "ALL-WEATHER PROTECTION",
    image: photos.interior,
    alt: "Molded black all-weather floor liner set",
    detail: "Custom-fit coverage for the everyday drive.",
  },
  {
    name: "Cargo Liner",
    type: "CARGO AREA",
    image: photos.cargo,
    alt: "Black molded all-weather liner fitted in a vehicle",
    detail: "A protective layer for life on the move.",
  },
  {
    name: "Complete Cabin",
    type: "FULL-CABIN SET",
    image: photos.interior,
    alt: "Textured molded all-weather liner",
    detail: "Floor-to-cargo protection in one considered set.",
  },
];

function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 3a2 2 0 0 1-.5 2.1L8 10.1a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c1 .3 2 .6 3 .7a2 2 0 0 1 1.6 1.9Z" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    snow: <><path d="M12 2v20M4 6l16 12M20 6 4 18M8 3l4 3 4-3M8 21l4-3 4 3M2 10l4 2-1 5M22 10l-4 2 1 5" /></>,
    droplet: <><path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z" /><path d="M9 16a3 3 0 0 0 3 3" /></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    car: <><path d="m5 11 1.5-5h11L19 11" /><path d="M3 11h18v7H3z" /><path d="M6 18v2M18 18v2M7 14h.01M17 14h.01" /></>,
  };
  return <svg {...common}>{paths[name] || paths.arrow}</svg>;
}

function Wordmark({ light = false }) {
  return (
    <a className={`wordmark ${light ? "wordmark-light" : ""}`} href="#home" aria-label="SABOK TIRE & MAT home">
      <img className="wordmark-image" src={light ? "./images/sabok-logo-footer.png" : "./images/sabok-logo-header.png"} alt="" />
    </a>
  );
}

function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span />{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [vehicle, setVehicle] = useState({ make: "", model: "", year: "" });
  const [vehicleMessage, setVehicleMessage] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const closeMenu = () => setMenuOpen(false);
  const handleDemoSubmit = (event, setMessage, message) => {
    event.preventDefault();
    setMessage(message);
    event.currentTarget.reset();
  };
  const handleVehicle = (event) => {
    event.preventDefault();
    if (!vehicle.make || !vehicle.model || !vehicle.year) {
      setVehicleMessage("Choose a make, model and year to preview the demo.");
      return;
    }
    setVehicleMessage(`Demo selection: ${vehicle.year} ${vehicle.make} ${vehicle.model}. Product matching is not connected.`);
  };

  return (
    <>
      <div className="announcement">
        <span>HALIFAX, NOVA SCOTIA</span>
        <span className="announcement-message">READY FOR EVERY SEASON. READY FOR THE ROAD.</span>
        <a href="tel:+19056169202"><Icon name="phone" size={14} /> +1 (905) 616-9202</a>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Wordmark />
          <button className="mobile-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "close" : "menu"} size={24} />
          </button>
          <nav className={`main-nav ${menuOpen ? "main-nav-open" : ""}`} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Tire Services</a>
            <a href="#liners" onClick={closeMenu}>Floor Liners</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <button className="button button-gold nav-booking" onClick={() => { setBookingOpen(true); closeMenu(); }}>Book now <Icon name="arrow" size={16} /></button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-grid">
            <div className="hero-content">
              <Eyebrow light>CONFIDENCE STARTS AT THE ROAD</Eyebrow>
              <h1>YOUR TIRES.<br />YOUR DRIVE.<br /><em>OUR PRIORITY.</em></h1>
              <p>Professional tire services and premium vehicle protection in Halifax.</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#services">Explore our services <Icon name="arrow" size={17} /></a>
                <a className="button button-outline" href="tel:+16477817003"><Icon name="phone" size={16} /> Call now · +1 (647) 781-7003</a>
              </div>
              <div className="hero-note"><span className="note-line" /> DRIVE SAFE. DRIVE BETTER.</div>
            </div>
            <div className="hero-aside">
              <span className="vertical-label">HALIFAX · NOVA SCOTIA · CANADA</span>
              <div className="hero-index"><strong>01</strong><span />03</div>
            </div>
          </div>
          <a className="hero-scroll" href="#services"><span>SCROLL TO EXPLORE</span><i /></a>
          <div className="hero-bottom">
            <span><Icon name="pin" size={16} /> 177 TRANSOM DRIVE, HALIFAX</span>
            <span>DESIGNED FOR THE WAY YOU DRIVE <b>↗</b></span>
          </div>
        </section>

        <section className="intro-strip">
          <span className="intro-marker">S / 01</span>
          <p>Thoughtful tire care.<br /><strong>Protection for every journey.</strong></p>
          <span className="intro-divider" />
          <span className="intro-copy">A local Halifax destination for essential tire services and premium all-weather vehicle protection.</span>
          <a href="#about" className="round-link" aria-label="Learn about SABOK"><Icon name="arrow" size={19} /></a>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-heading">
            <div>
              <Eyebrow>CARE FOR THE ROAD AHEAD</Eyebrow>
              <h2>Precision in every<br /><em>turn.</em></h2>
            </div>
            <div className="section-heading-side">
              <p>From seasonal changeovers to the right set of tires, our services are here to keep your plans moving.</p>
              <a className="text-link" href="#contact">Talk to our team <Icon name="arrow" size={16} /></a>
            </div>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <a className="service-card" href="#contact" key={service.number}>
                <div className="service-photo"><img src={service.image} alt={service.alt} loading="lazy" /><span className="service-number">{service.number}</span><span className="service-arrow"><Icon name="arrow" size={18} /></span></div>
                <div className="service-card-copy"><h3>{service.title}</h3><p>{service.description}</p></div>
              </a>
            ))}
          </div>
          <div className="services-foot"><span>YOUR VEHICLE, OUR ATTENTION.</span><span>01 — 04</span></div>
        </section>

        <section className="liner-feature" id="liners">
          <div className="liner-photo-wrap">
            <img src={photos.liner} alt="Premium all-weather protection inside a modern vehicle" loading="lazy" />
            <div className="liner-photo-overlay" />
            <div className="photo-caption"><span>BUILT FOR THE ELEMENTS</span><strong>HALIFAX WEATHER<br />DOESN'T WAIT.</strong></div>
            <div className="photo-index">SABOK / 02</div>
          </div>
          <div className="liner-content">
            <Eyebrow light>PREMIUM VEHICLE PROTECTION</Eyebrow>
            <h2>PROTECT YOUR<br />VEHICLE.<br /><em>EVERY SEASON.</em></h2>
            <p className="liner-lead">A better kind of everyday protection.</p>
            <p className="liner-body">Custom-fit all-weather floor liners help shield your interior from the things the road brings in. Think deep-dish coverage, raised edges and a finish that's made for easy cleanups.</p>
            <div className="benefit-grid">
              <span><Icon name="car" size={17} /> Vehicle-specific fit</span>
              <span><Icon name="shield" size={17} /> Raised protective edges</span>
              <span><Icon name="droplet" size={17} /> Water & spill protection</span>
              <span><Icon name="snow" size={17} /> Snow, mud & salt ready</span>
              <span><Icon name="sparkle" size={17} /> Easy to clean</span>
              <span><Icon name="check" size={17} /> Front, rear & cargo sets</span>
            </div>
            <a href="#catalogue" className="button button-gold">Find your floor liners <Icon name="arrow" size={17} /></a>
            <span className="liner-footnote">FITMENT AND AVAILABILITY TO BE CONFIRMED WITH SABOK.</span>
          </div>
        </section>

        <section className="catalogue-section section-pad" id="catalogue">
          <div className="catalogue-top">
            <div>
              <Eyebrow>MADE TO FIT YOUR EVERYDAY</Eyebrow>
              <h2>A cleaner kind<br />of <em>coverage.</em></h2>
            </div>
            <p>Explore a sample of the protection options available. Select your vehicle to start the demo fitment experience.</p>
          </div>
          <form className="vehicle-selector" onSubmit={handleVehicle}>
            <div className="selector-label"><span>01</span><div><strong>Find your fit</strong><small>SELECT YOUR VEHICLE</small></div></div>
            <label><span>Make</span><select value={vehicle.make} onChange={(e) => setVehicle({ ...vehicle, make: e.target.value })}><option value="">Select make</option><option>Toyota</option><option>Honda</option><option>Ford</option><option>Chevrolet</option><option>Subaru</option><option>Other</option></select></label>
            <label><span>Model</span><select value={vehicle.model} onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}><option value="">Select model</option><option>RAV4</option><option>Civic</option><option>F-150</option><option>CR-V</option><option>Outback</option><option>Other</option></select></label>
            <label><span>Year</span><select value={vehicle.year} onChange={(e) => setVehicle({ ...vehicle, year: e.target.value })}><option value="">Select year</option>{Array.from({ length: 16 }, (_, i) => 2026 - i).map((year) => <option key={year}>{year}</option>)}</select></label>
            <button className="button button-dark" type="submit">Show me options <Icon name="arrow" size={16} /></button>
            {vehicleMessage && <p className="selector-feedback" role="status">{vehicleMessage}</p>}
          </form>
          <div className="product-grid">
            {productCards.map((product, index) => (
              <article className="product-card" key={product.name}>
                <div className="product-image"><img src={product.image} alt={product.alt} loading="lazy" /><span className="product-number">0{index + 1}</span><button aria-label={`Learn about ${product.name}`} onClick={() => setBookingOpen(true)}><Icon name="arrow" size={18} /></button></div>
                <div className="product-info"><span>{product.type}</span><h3>{product.name}</h3><p>{product.detail}</p></div>
              </article>
            ))}
          </div>
          <p className="catalogue-disclaimer">Product images and fitment options are illustrative examples for this website presentation.</p>
          <p className="asset-credits">
            Image credits: <a href="https://commons.wikimedia.org/wiki/File:Fitted-rubber-car-mats-image.jpg" target="_blank" rel="noreferrer">Keystones</a> (floor-liner photos: <a href="https://commons.wikimedia.org/wiki/File:Fitted-rubber-car-mats-image.jpg" target="_blank" rel="noreferrer">fitted set</a> and <a href="https://commons.wikimedia.org/wiki/File:Tailored-rubber-mats-moulded-car-mats.jpg" target="_blank" rel="noreferrer">moulded set</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>); <a href="https://commons.wikimedia.org/wiki/File:Car_mechanic_worker_repairing_suspension_of_lifted_automobile_at_auto_repair_garage_shop.jpg" target="_blank" rel="noreferrer">Shixart1985</a> (vehicle service, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>); <a href="https://commons.wikimedia.org/wiki/File:Inside_a_Tire_Shop.jpg" target="_blank" rel="noreferrer">Visitor7</a> (tire-shop service image, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>); <a href="https://commons.wikimedia.org/wiki/File:Tire_Changer.jpg" target="_blank" rel="noreferrer">Flippin504</a> (tire changer, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer">CC BY 3.0</a>); <a href="https://commons.wikimedia.org/wiki/File:Dirty_car_tires_stacked_in_front_of_mechanic.jpg" target="_blank" rel="noreferrer">PheobeLongneck</a> (tire photo, CC0). Images are cropped for display.
          </p>
        </section>

        <section className="why-section">
          <div className="why-image"><img src={photos.hero} alt="Premium car on an open road" loading="lazy" /><div className="why-stamp"><span>DRIVE SAFE.</span><strong>DRIVE<br />BETTER.</strong></div></div>
          <div className="why-content">
            <Eyebrow light>WHY SABOK</Eyebrow>
            <h2>Good service.<br /><em>Good to go.</em></h2>
            <p className="why-intro">The details matter, from choosing the right tire to keeping your vehicle ready for the next season.</p>
            <div className="why-list">
              <div><span>01</span><strong>Professional tire services</strong><p>Considered care for the tires that carry you through.</p></div>
              <div><span>02</span><strong>Vehicle protection products</strong><p>Practical, custom-fit protection for every day.</p></div>
              <div><span>03</span><strong>Customer-focused service</strong><p>Friendly help focused on your vehicle and your needs.</p></div>
              <div><span>04</span><strong>Convenient Halifax location</strong><p>Find us at 177 Transom Drive in Halifax.</p></div>
            </div>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-topline"><Eyebrow>LOCAL ROOTS. ROAD-READY SERVICE.</Eyebrow><span>ABOUT / SABOK</span></div>
          <div className="about-body">
            <h2>For the roads<br />that bring you <em>here.</em></h2>
            <div className="about-copy">
              <p>SABOK TIRE & MAT is a local automotive tire and vehicle protection business serving Halifax, Nova Scotia.</p>
              <p>Whether it's time for a seasonal changeover or you want a little more protection for your interior, we're here to help you find the right next step.</p>
              <a className="text-link" href="#contact">Get in touch <Icon name="arrow" size={16} /></a>
            </div>
          </div>
          <div className="about-bottom"><span>HALIFAX, NOVA SCOTIA, CANADA</span><span>DRIVE SAFE. DRIVE BETTER.</span></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-left">
            <Eyebrow light>LET'S GET YOU MOVING</Eyebrow>
            <h2>Good journeys<br />start with a <em>hello.</em></h2>
            <p>Questions about tires or floor liners? Reach out and let's talk about your vehicle.</p>
            <div className="contact-details">
              <div className="contact-detail"><span className="detail-icon"><Icon name="pin" size={19} /></span><div><small>FIND US</small><span>177 Transom Drive<br />Halifax, Nova Scotia, Canada</span></div></div>
              <div className="contact-detail"><span className="detail-icon"><Icon name="phone" size={18} /></span><div><small>GIVE US A CALL</small><a href="tel:+19056169202">+1 (905) 616-9202</a><a href="tel:+16477817003">+1 (647) 781-7003</a></div></div>
              <div className="contact-detail"><span className="detail-icon"><Icon name="instagram" size={18} /></span><div><small>FOLLOW ALONG</small><a href="https://www.instagram.com/saboktire.ca/" target="_blank" rel="noreferrer">@SABOKTIRE.CA <span className="external-arrow">↗</span></a></div></div>
            </div>
            <div className="hours-card"><Icon name="clock" size={18} /><div><strong>Hours shown for presentation only</strong><span>Sample hours: Mon–Fri, 9am–5pm · To be confirmed</span></div></div>
          </div>
          <div className="contact-right">
            <div className="map-placeholder">
              <div className="map-lines"><i /><i /><i /><i /><i /><i /><i /></div>
              <span className="map-road road-one" /><span className="map-road road-two" /><span className="map-road road-three" />
              <div className="map-marker"><span><Icon name="pin" size={21} /></span><strong>SABOK TIRE & MAT</strong><small>177 TRANSOM DRIVE</small></div>
              <div className="map-label">HALIFAX<br /><small>NOVA SCOTIA</small></div>
              <span className="map-demo-tag">LOCATION PREVIEW</span>
            </div>
            <form className="contact-form" onSubmit={(event) => handleDemoSubmit(event, setContactMessage, "Demo only — your message has not been sent.")}>
              <div className="form-heading"><strong>Send us a note</strong><span>DEMO FORM</span></div>
              <div className="form-row"><label>Your name<input name="name" required placeholder="Name" /></label><label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label></div>
              <label>What can we help with?<textarea name="message" rows="3" required placeholder="Tell us a little about what you need..." /></label>
              <div className="form-submit-row"><button type="submit" className="button button-gold">Send a demo message <Icon name="arrow" size={16} /></button><span>NO INFORMATION IS SENT OR STORED.</span></div>
              {contactMessage && <p className="form-feedback" role="status">{contactMessage}</p>}
            </form>
          </div>
        </section>

        <section className="appointment-band">
          <div><Eyebrow light>READY WHEN YOU ARE</Eyebrow><h2>Make room for a<br /><em>better drive.</em></h2></div>
          <p>Start a conversation about tire service or vehicle protection. Our demo request form is just a preview.</p>
          <button className="button button-gold" onClick={() => setBookingOpen(true)}>Request an appointment <Icon name="arrow" size={16} /></button>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand"><Wordmark light /><p>DRIVE SAFE.<br />DRIVE BETTER.</p></div>
          <div className="footer-nav"><span>EXPLORE</span><a href="#home">Home</a><a href="#services">Tire Services</a><a href="#liners">Floor Liners</a><a href="#about">About SABOK</a></div>
          <div className="footer-nav"><span>GET IN TOUCH</span><a href="tel:+19056169202">+1 (905) 616-9202</a><a href="tel:+16477817003">+1 (647) 781-7003</a><a href="#contact">177 Transom Drive<br />Halifax, NS, Canada</a><a href="https://www.instagram.com/saboktire.ca/" target="_blank" rel="noreferrer">@SABOKTIRE.CA ↗</a></div>
          <div className="footer-callout"><span>YOUR NEXT<br />JOURNEY STARTS<br />HERE.</span><a href="#contact" className="round-link"><Icon name="arrow" size={19} /></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} SABOK TIRE & MAT</span><span>177 TRANSOM DRIVE · HALIFAX, NOVA SCOTIA</span><span>WEBSITE CONCEPT PREVIEW</span></div>
      </footer>

      {bookingOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) { setBookingOpen(false); setFormMessage(""); } }}>
          <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
            <button className="modal-close" aria-label="Close appointment form" onClick={() => { setBookingOpen(false); setFormMessage(""); }}><Icon name="close" size={22} /></button>
            <Eyebrow>DEMO APPOINTMENT REQUEST</Eyebrow>
            <h2 id="booking-title">Let's plan your<br /><em>next visit.</em></h2>
            <p>This sample form is for presentation only. Nothing is sent to SABOK.</p>
            <form onSubmit={(event) => handleDemoSubmit(event, setFormMessage, "Demo only — no appointment has been requested or booked.")}>
              <label>Your name<input name="name" required placeholder="Name" /></label>
              <label>Phone number<input name="phone" type="tel" required placeholder="+1 (___) ___-____" /></label>
              <label>What do you need?
                <select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Seasonal tire changeover</option><option>Tire installation</option><option>Wheel balancing</option><option>Floor liners</option><option>Something else</option></select>
              </label>
              <label>Preferred date <input name="date" type="date" /></label>
              <button type="submit" className="button button-dark">Preview request <Icon name="arrow" size={16} /></button>
              {formMessage && <p className="form-feedback modal-feedback" role="status">{formMessage}</p>}
            </form>
            <div className="modal-note"><Icon name="shield" size={16} /> DEMO INTERACTION · NO DATA SENT OR STORED</div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
