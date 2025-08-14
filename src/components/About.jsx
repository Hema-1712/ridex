import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import aimage from '../assets/images/a2.jpg';
import aimage1 from '../assets/images/a1.avif';

import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaMotorcycle, FaTools, FaUsers, FaHandshake } from "react-icons/fa";

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const points = [
    {
      icon: <FaMotorcycle size={40} className="text-danger" />,
      title: "Premium Bike Selection",
      desc: "We offer only the latest and most reliable bikes from trusted brands."
    },
    {
      icon: <FaTools size={40} className="text-danger" />,
      title: "Expert Service",
      desc: "Our trained technicians ensure your bike stays in perfect condition."
    },
    {
      icon: <FaUsers size={40} className="text-danger" />,
      title: "Biker Community",
      desc: "Join our rides, events, and meetups with fellow motorbike lovers."
    },
    {
      icon: <FaHandshake size={40} className="text-danger" />,
      title: "Customer Support",
      desc: "From purchase to after-sales, we provide complete assistance."
    }
  ];
  return (
      <>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'black' }} data-aos="slide-right">
          <div className="container-fluid">
            <Link className="navbar-brand text-white" to="/">RIDEX</Link>
            <Link to="/">
                                    <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                    </Link>
            <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
  
            <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
              <ul className="navbar-nav">
                 <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                                <li className="nav-item mx-2"><Link to="/bike" className="nav-link text-white">BIKE MODELS</Link></li>
                                 <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                                <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                                <li className="nav-item mx-2"><Link to="/test" className="nav-link text-white">TEST DRIVE</Link></li>
                                 <li className="nav-item mx-2"><Link to="/track" className="nav-link text-white">TRACK BY ORDER</Link></li>
                
                                <li className="nav-item mx-2"><Link to="/sign" className="nav-link text-white">REGISTER / LOGIN</Link></li>
  
              </ul>
               <div className="d-flex gap-3 align-items-center justify-content-center">
          <FaSearch style={{ cursor: 'pointer' }} />
          <FaShoppingBag style={{ cursor: 'pointer' }} />
        </div>
            </div>
           
          </div>
           
      </nav>

      <div className="container mt-5 mb-5">

                                    <img src={aimage} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>

      </div>
      <div className="container mt-5 mb-5">
        <div className="row justify-content-center" style={{gap:'100px'}} >
          <div className="col-md-5">
<h4>
  ABOUT US
</h4>
<h6>
At Ridex, we believe a motorbike isn’t just a machine — it’s a symbol of freedom, power, and individuality. Since our journey began in [Year], we’ve been committed to bringing riders the finest two-wheeled experiences, blending cutting-edge technology with unmatched style.
<br/>
We believe owning a bike is not just about transportation — it’s about freedom, adrenaline, and lifestyle. That’s why we combine top-quality bikes, expert service, and a strong biking community to make sure your journey never stops.
<br/>From high-performance sports bikes to comfortable cruisers and rugged adventure machines, every model we offer is carefully selected to meet the needs of passionate riders. Our showroom is more than a place to buy a bike — it’s a hub for the biking community, where enthusiasts come together to share stories, plan rides, and celebrate the thrill of the open road.
</h6>
          </div>
          <div className="col-md-5">
                                                <img src={aimage1} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>

          </div>
        </div>

      </div>


  

    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4">Why Choose Us</h2>
        <div className="row g-4">
          {points.map((point, idx) => (
            <div className="col-md-3 text-center" key={idx}>
              {point.icon}
              <h5 className="mt-3">{point.title}</h5>
              <p className="text-muted">{point.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  <section class="py-5 bg-light" id="our-story">
  <div class="container">
    <div class="row justify-content-center mb-4">
      <div class="col-lg-8 text-center">
        <h2 class="fw-bold">Our Story</h2>
        <p class="text-muted mb-0">
          Every great ride starts with a dream — and ours began in <strong>1997</strong> with a simple mission:
          to bring world-class motorbikes closer to passionate riders in <strong>Bangalore</strong>.
        </p>
      </div>
    </div>

    <div class="row justify-content-center">
      <div class="col-lg-10">
        <div class="card border-0 shadow-sm">
          <div class="card-body p-4 p-md-5">
            <p class="mb-3">
              What started as a small garage with a few models has grown into a
              <strong>premier destination for bike lovers</strong>, offering the latest machines from top brands,
              expert servicing, and a community that shares the thrill of the open road.
            </p>
            <p class="mb-3">
              Over the years, we’ve seen riders come in as customers and leave as family. We’ve celebrated first rides,
              long journeys, racing victories, and unforgettable adventures. Each bike we deliver carries a promise of
              <strong>performance, style, and freedom</strong>.
            </p>
            <p class="mb-0">
              Today, <strong>RIDEX</strong> stands for trust, quality, and passion. As we look ahead,
              we’re committed to fueling dreams—one ride at a time.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="row justify-content-center mt-5">
      <div class="col-lg-10">
        <h5 class="text-center mb-4">Milestones</h5>
        <ul class="list-group list-group-flush">
          <li class="list-group-item d-flex align-items-start">
            <span class="badge bg-dark me-3">[2018]</span>
            Opened our first garage with 3 models.
          </li>
          <li class="list-group-item d-flex align-items-start">
            <span class="badge bg-dark me-3">[2020]</span>
            Launched authorized service center & community rides.
          </li>
          <li class="list-group-item d-flex align-items-start">
            <span class="badge bg-dark me-3">[2023]</span>
            Expanded showroom & added premium superbike lineup.
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>


        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="flip-right">
            <div className="footer-links">
              <h3>RIDEX</h3>
                          <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/bike">Bike Models</Link></li>
                            <li><Link to="/about">About us</Link></li>
                            <li><Link to="/contact">Get In Touch</Link></li>
                                            <li><Link to="/test">Test Drive</Link></li>
            
                          </ul>
                        </div>
                           
              
                        <div className="footer-links">
                          <h3>SUPPORT</h3>
                          <ul>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Shipping Policy</a></li>
                            <li><a href="#">Track By Order</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                                          <li><a href="#">Terms & Conditions</a></li>
              
                          </ul>
                        </div>
              
                        <div className="footer-links">
                          <h3>DEVELOPERS</h3>
                          <ul>
                            <li><a href="#">Support</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Legal</a></li>
                            <li><a href="#">FAQs</a></li>
                            <li><a href="#">Careers</a></li>
                          </ul>
                        </div>
              
                        <div className="footer-links">
                          <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
                          <p className="mb-3">Get latest offers & trends in your inbox.</p>
                          <form className="d-flex flex-column flex-sm-row gap-2">
                            <input type="email" className="form-control" placeholder="Enter your email" required />
                            <button className="btn btn-danger">Subscribe</button>
                          </form>
                        </div>
                      </div>
                     <div className="footer-bottom"data-aos="flip-right">
                                   <div className="icons"data-aos="flip-right">
                                    <i className="bi bi-facebook"></i>
                                    <i className="bi bi-linkedin"></i>
                                    <i className="bi bi-pinterest"></i>
                                    <i className="bi bi-whatsapp"></i>
                                    <i className="bi bi-instagram"></i>
                                  </div>
                                     <p>RIDEX &copy; 2025 All rights reserved.</p>
                                     </div>
        </footer>
      </>
    );
  }
  
  export default About;
  