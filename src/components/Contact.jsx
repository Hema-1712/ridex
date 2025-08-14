import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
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




    <section className="py-5 " id="contact">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-dark fw-bold">
            Got a question or want to book a test ride? We’re here to help.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Contact Form */}
          <div className="col-md-6">
            <form>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" placeholder="Enter your email" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="5" placeholder="Your message..." required></textarea>
              </div>
              <button type="submit" className="btn btn-danger">Send Message</button>
            </form>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success mt-3 d-inline-flex align-items-center"
            >
              <FaWhatsapp className="me-2" /> Chat on WhatsApp
            </a>
          </div>

          {/* Contact Info & Map */}
          <div className="col-md-6">
            <div className="p-4 bg-white shadow-sm rounded mb-4">
              <h5 className="fw-bold mb-3">Showroom Address</h5>
              <p><FaMapMarkerAlt className="text-danger me-2" /> 123 Jp Nagar,<br/> Koramangala,<br/>
              Bangalore,<br/>
              Karnataka<br/></p>

              <h5 className="fw-bold mt-4 mb-3">Call Us</h5>
              <p><FaPhoneAlt className="text-danger me-2" /> +91 98765 43210</p>

              <h5 className="fw-bold mt-4 mb-3">Email</h5>
              <p><FaEnvelope className="text-danger me-2" /> info@ridex.com</p>

              {/* Social Media Icons */}
              <div className="mt-4 d-flex gap-3 justify-content-center">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-dark fs-5"><FaFacebookF /></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-dark fs-5"><FaInstagram /></a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-dark fs-5"><FaTwitter /></a>
              </div>
            </div>

            {/* Google Map Embed */}
           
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
  
  export default Contact;
  