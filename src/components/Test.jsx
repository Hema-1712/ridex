import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import image from '../assets/images/t1.jpg';
import image2 from '../assets/images/t2.jpg';

import { FaMotorcycle, FaCalendarAlt, FaUser, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Test() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const events = [
    {
      title: "Weekend Adventure Ride",
      date: "25th August 2025",
      location: "Manali to Leh",
      description: "Join us for a thrilling 3-day ride through the Himalayas with experienced riders and full support."
    },
    {
      title: "Night City Ride",
      date: "10th September 2025",
      location: "Mumbai",
      description: "A scenic night ride through the heart of the city, perfect for beginners and pros alike."
    },
    {
      title: "Freedom Ride",
      date: "2nd October 2025",
      location: "Delhi to Jaipur",
      description: "Celebrate the spirit of riding with a 1-day open road journey across beautiful landscapes."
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

       <div className="container-fluid position-relative text-white text-center mt-5" 
         style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh' }} 
         data-aos="flip-right">
         <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
         <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">
           <h1 className="display-3 fw-bold"    data-aos="flip-right">RIDEX</h1>
         
           <Link to="/bike" className="btn btn-danger px-4 py-2 mt-3">Book an Order</Link>
         </div>
       </div>



    <section className="py-5 bg-light text-dark">
      <div className="container text-dark">
        <h2 className="fw-bold text-center mb-4">Upcoming Ride Events</h2>
        <p className="text-center text-dark mb-5">
          Be part of our biking community and join our exclusive riding events.
        </p>
        <div className="row g-4 ">
          {events.map((event, idx) => (
            <div className="col-md-4 text-light" key={idx}>
              <div className="card bg-dark shadow-sm border-0 h-100">
                <div className="card-body text-center text-light">
                  <h5 className="fw-bold">{event.title}</h5>
                  <p className="text-danger fw-bold mb-1">{event.date}</p>
                  <p className="text-dark mb-1">{event.location}</p>
                  <p>{event.description}</p>
                  <button className="btn btn-outline-danger btn-sm fw-bold">Register Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-5 bg-light" id="test-drive">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Book a Test Ride</h2>
          <p className="text-dark">Experience the thrill before you own it.</p>
        </div>

        <div className="row g-4">
          {/* Booking Form */}
          <div className="col-md-6">
            <div className="p-4 bg-white shadow-sm rounded">
              <form>
                {/* Name */}
                <div className="mb-3">
                  <label className="form-label"><FaUser className="me-2 text-info" /> Full Name</label>
                  <input type="text" className="form-control" placeholder="Enter your full name" required />
                </div>

                {/* Phone */}
                <div className="mb-3">
                  <label className="form-label"><FaPhoneAlt className="me-2 text-info" /> Phone Number</label>
                  <input type="tel" className="form-control" placeholder="Enter your phone number" required />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label"><FaEnvelope className="me-2 text-info" /> Email Address</label>
                  <input type="email" className="form-control" placeholder="Enter your email" required />
                </div>

                {/* Bike Model */}
                <div className="mb-3">
                  <label className="form-label"><FaMotorcycle className="me-2 text-info" /> Select Bike Model</label>
                  <select className="form-select" required>
                    <option value="">Choose a bike</option>
                    <option value="racing">Racing 500X</option>
                    <option value="cruiser">Cruiser Pro</option>
                    <option value="adventure">Adventure 900</option>
                    <option value="electric">E-Rider Max</option>
                  </select>
                </div>

                {/* Date */}
                <div className="mb-3">
                  <label className="form-label"><FaCalendarAlt className="me-2 text-info" /> Preferred Date</label>
                  <input type="date" className="form-control" required />
                </div>

                {/* Location */}
                <div className="mb-3">
                  <label className="form-label"><FaMapMarkerAlt className="me-2 text-info" /> Test Ride Location</label>
                  <select className="form-select" required>
                    <option value="">Select a location</option>
                    <option value="main">Main Showroom</option>
                    <option value="citycenter">City Center Branch</option>
                  </select>
                </div>

                {/* Submit */}
                <button type="submit" className="btn btn-danger w-100">Book Test Ride</button>
              </form>
            </div>
          </div>

          {/* Image / Info */}
          <div className="col-md-6">
            <div className="p-4 bg-dark text-white rounded shadow-sm">
              <h4 className="fw-bold">Why Book a Test Ride?</h4>
              <ul className="mt-3 list-unstyled">
                <li>Feel the performance before making a decision.</li>
                <li>Test comfort, handling, and braking.</li>
                <li>Get expert guidance from our team.</li>
                <li>Completely free & no obligation.</li>
              </ul>
            </div>

            <img 
              src={image2} 
              alt="Test Ride" 
              className="img-fluid mt-4 rounded shadow-sm"
            />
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
  
  export default Test;
  