import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [selectedTiming, setSelectedTiming] = useState("");

  const services = [
    { name: "Flower Decoration", image: "https://images.openai.com/static-rsc-4/olxjOO6Xk-mt_2MPlJ86GbzR-iZT_LYc4dvhQ2TwysSMkB6SLZ4RzX51BHMvz0O-j-odS2fevf_SBMmwL4K89-kGoVr3rg2jZeMYxp95McgyDJJboISJmlvo0qtJ2krr8_2N3mB5WVsUM0Yd-OR43R6aww-a4emrCByUjvM67FNqTuarCHk7GlrK8g7ScPK4?purpose=fullsize", description: "Beautiful wedding stage, flower decoration." },
    { name: "Flower Garlands", image: "https://www.floralhub.in/cdn/shop/files/gr-48.png?v=1775534101", description: "Rose, jasmine, sevanti and mixed flower garlands." },
    { name: "Pandal Decoration", image: "https://images.openai.com/static-rsc-4/LDA0V89T1xpB4Sr-GX7q2J7mbc2jApxxPGXmY6ZZSf1DC34ZWH_JcavxWgh44kSjchR_2U6jfEn6t8wu9EkxgeUv0Cr8TmqCVF-pCEvEJUCv93H_GuIoV6dXMd3YFEwCGqR3rY_5FFswEr64-9VD8OiqRv3Ra-0pVdtDbNpBo2qVDai8AjoCUyaunj390paw?purpose=fullsize", description: "Traditional and modern pandal arrangements." },
    { name: "Sound System", image: "https://5.imimg.com/data5/SELLER/Default/2023/6/313928322/ZH/JW/TH/190852559/professional-sound-system-0637812085719467648-500x500.jpg", description: "Professional DJ and sound system arrangements." },
    { name: "Birthday Parties", image: "https://images.openai.com/static-rsc-4/xtjsVq9zEEWCJ4M9Me6cQsCWjdLW7coeTDwyj1geMdhkH_FaTJFM8vCGKP2bQbLbzJPTeklBdeVZf0l07a7rd2AQ65BFSV4EWJqYs7kD2p9LLK0P9t9838GXhPVssY64RuOFc1J_D8GOzb0VLqW-3ScWx67OhL_2QZl4Fl4YEc2VfR896FOhL1TfsN7QqovX?purpose=fullsize", description: "Colorful birthday party decorations." },
    { name: "Engagement", image: "https://images.openai.com/static-rsc-4/vbYY0Et-X4aZR9SJsIgkflxv4jGY-700NokngvB7tQLodr5fkZb0ubKyiSpoO6PmHne1je2gWNtFziUSRAdoSaP0Q7qtloA7Bdn6yzguf2l3ijyg2fxRc17Dv15EeCOvAvci9WF00MjSYiE3dDMjWZVw96XV4teub4kcGxY5TKgDkOzXgw18ZYqonNvKV7HJ?purpose=fullsize", description: "Beautiful engagement stage arrangements." },
    { name: "Naming Ceremony", image: "https://images.openai.com/static-rsc-4/oUs0ITIfSCENSnCNx1MvHiKgXx0XTEeDqmp5a-GFrwoRMh9G7vRphNmHGhDFYbFMYel9UD9xtALgEc2MdYpN20uSc66cl3uhK7tF4v7HKUU0itJQzzDg3HXNnwtE00ycDSl3vFgchg8XL4zlZoUErRUJ8OIY2H2dryL_oZViZsi4FpjZOo51c1_ZalIfduGk?purpose=fullsize", description: "Traditional naming ceremony arrangements." },
    { name: "Baby Shower", image: "https://static.wixstatic.com/media/f74625_4a3b456054de4765bffc6543e4c251a3~mv2.jpg/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/bangalore%20photographers%20zone-261.jpg?utm_source=chatgpt.com", description: "Beautiful baby shower decorations." },
    { name: "Haldi Ceremony", image: "https://images.openai.com/static-rsc-4/Uue8rWj3CHG5jUbj_DUh-8hu1rwP-MJn6lSRwk3XjJskJAZ6gT5h1Y8V4QQcrKxJGtzMb-NWDBabnoec7LtBrOalYdETSWubeQMnpvT1ysegnhjMd5tuOzA8AHtJKTCLzzIB0cooPSx9Itruhrwc3UxajYZostY_eFfCBAu4VbnHqtA2WvUV2MrTE4x0U6zO?purpose=fullsize", description: "Yellow flowers and traditional Haldi decoration." },
    { name: "Mehendi Ceremony", image: "https://www.prabhatkhabar.com/_next/image?q=75&url=https%3A%2F%2Fwpmedia.prabhatkhabar.com%2Fuploads%2F2026%2F02%2Fdecoration-for-mehndi.jpg&w=640", description: "Colorful traditional Mehendi decoration." }
  ];

  const galleryImages = [
    { name: " Wedding Stage", image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900" },
    { name: "Pandal Decoration", image: "https://images.openai.com/static-rsc-4/5E8CoSS9eFK1LvSPqlJsxTxmMfAx1CcnFt9XgKPD-duWtftJzLl754BuC-SqyXok5XL_EldOw6cIRDWcVPkgoUG527kApwERpIzxPo6M92tho4fsKnTTI40BghW7Sr7bdeUIb6xrzsxGVh9Kzk1fA_LpABwxVcv2SzoLtVs03GK2kKNzIUoeblTsXBOSWoZU?purpose=fullsize" },
    { name: "Wedding Decoration", image: "https://images.openai.com/static-rsc-4/6h-C_ul2DW6Lw1WZpwDRiIxNqtAis6QgV96FLkBqXWRx3evce9q5LLnfXI8C8Tky-QEyJwfydN7cJu9Z9SloJ_YRS2ebKZ8w5p-HDR6zwMqSf5KksRhy9FO3XkvYnnO9xxF0qWVVYsqWTE1MTjc87DHSaPSPywgpaV5BmkngaA-L3uHh9VsS7rPXYDMPUxO4?purpose=fullsize" },
    { name: "Sound System", image: "https://images.openai.com/static-rsc-4/njy-tyY7BVFqHqpxP64jnvbxdGssOECd9yPbeY-vg0WjzamXfQlABNSiZtMdyZbG63PdW8jyZzN2wNydoKOZgK3kxFbCiXXhftHnnzkpFr5r8eeS0oeAR2htn2yQoKhMcMMdQxM5nlw5TaYQ-v5Zsd0Hcn1UL8Z2gvkh-OQlMA3K-gBalfgsrzhgiIUCz8WB?purpose=fullsize" },
    { name: "Birthday Decoration", image: "https://images.openai.com/static-rsc-4/auT6LAsU95vKZFpbOQNGEBlcc1A0kzV4TMk55oyhuX_JpBKkkDK1Cliv042SvBJ7i5WEwXVpC9LefG7CkioUX0ZO7ihVvREm_SIFn79HExjUPvObz8IAQV1-hR_VAFwBKUGIe9XRUcmuegzINOjR1RfwmFBjFNsJCYN7j6Q-f7NdQYTt-dI-7A8XC8QwMQb3?purpose=fullsize" },
    { name: "Engagement Celebration", image: "https://i.pinimg.com/736x/af/1b/8f/af1b8f2591fd67cce64a95147c5929d8.jpg" },
    { name: "Haldi Ceremony", image: "https://horaservices.com/api/uploads/compressed_webp/1792853948566-Multicolour%20Garden%20Haldi%20Yellow%20Backdrop%20Decor.webp" },
    { name: "Flower Garlands", image: "https://images.openai.com/static-rsc-4/iPVmOJ3EnwfFvE4W1x_K2rd9OLd2CMhxq5eMvC8da1U9YOgOKkO14PepK85_VZulQ-kxf85RG7REMCQazP0k--jwnt6xZoAxBJfOb2f9I19jk7fE_5T3zh03GNfS06zw95_Li7VNBVwp8svZFWGiUM-gLUmxMWbHlIEI6k-fgoj2c8Gvvvmqxbcb1ajniPFc?purpose=fullsize" }
  ];

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration submitted successfully!");
    e.target.reset();
  };

  const handleEventChange = (eventName) => {
    if (selectedEvents.includes(eventName)) {
      setSelectedEvents(selectedEvents.filter(e => e !== eventName));
    } else {
      setSelectedEvents([...selectedEvents, eventName]);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (selectedEvents.length === 0) {
      alert("Please select at least one Event!");
      return;
    }
    if (!selectedTiming) {
      alert("Please select Timing!");
      return;
    }
    const bookingData = {
      name: form.querySelector('input[placeholder="Customer Name"]').value,
      phone: form.querySelector('input[placeholder="Mobile Number"]').value,
      eventType: selectedEvents.join(", "),
      eventDate: form.querySelector('input[type="date"]').value,
      location: form.querySelector('input[placeholder="Event Location"]').value,
      timing: selectedTiming,
      requirements: form.querySelector('textarea').value,
    };
    try {
      const res = await fetch("https://shri-maruti-backend-2.onrender.com/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      if (res.ok) {
        const msg = `New Booking!%0AName: ${bookingData.name}%0APhone: ${bookingData.phone}%0AEvent: ${bookingData.eventType}%0ADate: ${bookingData.eventDate}%0ALocation: ${bookingData.location}%0ATiming: ${bookingData.timing}`;
        window.open(`https://wa.me/919880495939?text=${msg}`, "_blank");
        alert("Booking Successful! We will contact you soon!");
        form.reset();
        setSelectedEvents([]);
        setSelectedTiming("");
      } else {
        alert("Booking Failed! Try again");
      }
    } catch (err) {
      alert("Server starting... Please try after 30 sec");
    }
  };

  const blackBox = { background: '#1e1e1e', borderRadius: '20px', padding: '5px 0', width: '100%', color: '#fff', textAlign: 'left' };
  const row = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', borderTop: '1px solid #333', cursor: 'pointer', fontSize: '18px' };
  const circle = (active) => ({ width: '26px', height: '26px', borderRadius: '50%', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: active ? '#fff' : 'transparent', flexShrink: 0 });

  return (
    <div className="website">
      <nav className="navbar">
        <div className="top-logo">
          <h2>SHRI MARUTI MANTAPA</h2>
          <h3>INGALESHWAR</h3>
          <p>Proprietor: Shrishail Hugar</p>
        </div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#register">Register</a>
          <a href="#booking">Book Event</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Welcome to Shri Maruti Mantapa</h1>
          <h2>Make Your Special Day Memorable</h2>
          <p>We Organize All Types of Events with Love and Care.</p>
          <a href="#booking" className="book-btn">Book Your Event</a>
        </div>
      </section>
      <section id="about" className="section about">
        <h2>About Us</h2>
        <p>Shri Maruti Mantapa is an event management service in Ingaleshwar. We provide wedding decoration, flower garlands, pandal decoration, sound systems, birthday parties, engagement, naming ceremony, baby shower, Haldi and Mehendi arrangements. Our aim is to make every celebration beautiful and memorable.</p>
      </section>
      <section id="services" className="section services">
        <h2>Our Services</h2>
        <p className="section-subtitle">We provide all types of event management services.</p>
        <div className="service-container">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <img src={service.image} alt={service.name} loading="lazy" />
              <div className="service-info">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <a href="#booking" className="service-btn">Book Now</a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="gallery" className="gallery-section">
        <h2>Our Event Gallery</h2>
        <p className="section-subtitle">Beautiful memories of our celebrations.</p>
        <div className="gallery">
          {galleryImages.map((item, index) => (
            <div className="gallery-card" key={index}>
              <img src={item.image} alt={item.name} loading="lazy" />
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </section>
      <section id="register" className="form-section">
        <h2>Customer Registration</h2>
        <p>Register with us to plan your special event.</p>
        <form onSubmit={handleRegister}>
          <input type="text" placeholder="Enter Your Full Name" required />
          <input type="tel" placeholder="Enter Mobile Number" pattern="[0-9]{10}" title="Enter a valid 10-digit mobile number" required />
          <input type="email" placeholder="Enter Email Address" required />
          <input type="text" placeholder="Enter Your Address" required />
          <button type="submit">Register Now</button>
        </form>
      </section>

      <section id="booking" className="form-section booking-section">
        <h2>Book Your Event</h2>
        <p>Tell us about your upcoming celebration.</p>
        <form onSubmit={handleBooking}>
          <input type="text" placeholder="Customer Name" required />
          <input type="tel" placeholder="Mobile Number" pattern="[0-9]{10}" title="Enter a valid 10-digit mobile number" required />

          {/* EVENTS - HIGE - Black Box Multi + Round Right */}
          <div style={blackBox}>
            <p style={{ padding: '15px 20px', color: '#888', fontSize: '18px', margin: 0 }}>Select Event Type (Multiple)</p>
            {services.map((service, index) => (
              <div key={index} onClick={() => handleEventChange(service.name)} style={row}>
                <span>{service.name}</span>
                <div style={circle(selectedEvents.includes(service.name))}>
                  {selectedEvents.includes(service.name) && <div style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: '#000' }}></div>}
                </div>
              </div>
            ))}
          </div>

          <label>Event Date</label>
          <input type="date" required />
          <input type="text" placeholder="Event Location" required />

          {/* TIMING - Same style Single */}
          <div style={blackBox}>
            <p style={{ padding: '15px 20px', color: '#888', fontSize: '18px', margin: 0 }}>Select Timing</p>
            {['Morning', 'Afternoon', 'Evening', 'Night'].map((t, i) => (
              <div key={i} onClick={() => setSelectedTiming(t)} style={row}>
                <span>{t}</span>
                <div style={circle(selectedTiming === t)}>
                  {selectedTiming === t && <div style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: '#000' }}></div>}
                </div>
              </div>
            ))}
          </div>

          <textarea placeholder="Additional Requirements" rows="4"></textarea>
          <button type="submit">Submit Booking</button>
        </form>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p><strong>Business:</strong> Shri Maruti Mantapa</p>
        <p><strong>Location:</strong> Ingaleshwar</p>
        <p><strong>Proprietor:</strong> Shrishail Hugar</p>
        <p><strong>Phone:</strong> 9880495939</p>
      </section>
      <footer className="footer">
        <h2>SHRI MARUTI MANTAPA</h2>
        <h3>INGALESHWAR</h3>
        <p>Proprietor: Shrishail Hugar</p>
        <h3 className="footer-quote">"Your Happiness is Our Celebration!"</h3>
        <p>Made with ❤️ and Love</p>
        <p className="copyright">© 2026 Shri Maruti Mantapa. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
