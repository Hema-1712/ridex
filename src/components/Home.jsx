import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import image from '../assets/images/t3.avif';
import image1 from '../assets/images/g1.jpg';
import image2 from '../assets/images/g2.jpg';
import image3 from '../assets/images/g3.jpg';
import image4 from '../assets/images/g4.jpg';
import image5 from '../assets/images/g5.jpg';
import image6 from '../assets/images/g6.jpg';
import image7 from '../assets/images/g7.jpg';
import image8 from '../assets/images/g8.jpg';
import image9 from '../assets/images/g9.jpg';
import image10 from '../assets/images/g10.jpg';
import image11 from '../assets/images/g11.jpg';
import image12 from '../assets/images/g12.jpg';

import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaMotorcycle, FaTools, FaTruck } from "react-icons/fa";

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
    const services = [
    {
      icon: <FaMotorcycle size={40} className="text-danger" />,
      title: "Bike Sales",
      desc: "Explore a wide range of premium motorcycles from top brands."
    },
    {
      icon: <FaTools size={40} className="text-danger" />,
      title: "Repair & Maintenance",
      desc: "Professional servicing to keep your ride in perfect condition."
    },
    {
      icon: <FaMotorcycle size={40} className="text-danger" />,
      title: "Riding Gear",
      desc: "High-quality helmets, jackets, and accessories for your safety."
    },
    {
      icon: <FaTruck size={40} className="text-danger" />,
      title: "Home Delivery",
      desc: "Get your dream bike delivered straight to your doorstep."
    }
  ];
  const reviews = [
    {
      name: "Rahul S.",
      text: "Best bike showroom in town! Got my dream bike and the service is amazing.",
      rating: 5
    },
    {
      name: "Anita M.",
      text: "Super friendly staff and they helped me choose the perfect riding gear.",
      rating: 4
    },
    {
      name: "Vikram K.",
      text: "Great variety of bikes and quick delivery. Highly recommended!",
      rating: 5
    }
  ];

  const galleryImages = [
    { src:image1
       },
    { src: image2 },
    { src: image3 },
    { src: image4 },
    { src: image5 },
    { src: image6 },
      { src: image7 },
    { src: image8 },
    { src: image9 },
    { src: image10 },
    { src: image11 },
    { src: image12 },
  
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
           <h1 className="fw-bold display-4">Ride Beyond Limits</h1>
          <p className="lead">Experience speed, power, and style like never before.</p>
           <h1 className="display-3 fw-bold"    data-aos="flip-right">RIDEX</h1>
         
           <Link to="/bike" className="btn btn-danger px-4 py-2 mt-3">Book an Order</Link>
         </div>
       </div>

      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">About Us</h2>
          <p className="text-dark mb-4">
            At RIDEX we bring world-class motorbikes closer to passionate riders.
            Whether you're into superbikes, cruisers, or adventure machines, we've got you covered.
          </p>
        <Link to="/about" className='btn btn-danger'>LEARN MORE</Link>
        </div>
      </section>


<div className="container py-5">
      <h2 className="text-center text-light fw-bold mb-4">Our Gallery</h2>
      <p className="text-center text-light mb-5">Glimpse into our running Grace.</p>

      <div className="row g-4">
        {galleryImages.map((img, index) => (
          <div className="col-sm-6 col-md-4" key={index}>
            <div className="gallery-img-wrapper shadow-sm">
              <img
                src={img.src}
                alt='image'
                className="img-fluid rounded"
              />
              <p className="text-center mt-2 text-muted small">{img.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Our Services</h2>
        <div className="row g-4">
          {services.map((service, idx) => (
            <div className="col-md-3 text-center" key={idx}>
              {service.icon}
              <h5 className="mt-3">{service.title}</h5>
              <p className="text-muted">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  
  

    <section className="py-5 bg-light text-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">What Our Riders Say</h2>
        <div className="row g-4">
          {reviews.map((review, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="p-4 rounded shadow-sm bg-secondary h-100">
                <p className="mb-3">"{review.text}"</p>
                <h6 className="fw-bold mb-1">{review.name}</h6>
                <p className="text-warning mb-0">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  

<section className="py-5 bg-primary text-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Join Our Biker Club</h2>
        <p className="mb-4">
          Subscribe to get exclusive ride invites, latest bike updates, and special offers.
        </p>
        <form className="row justify-content-center g-2">
          <div className="col-md-6 col-sm-8">
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="col-auto">
            <button type="submit" className="btn btn-dark px-4 fw-bold">
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </section>



      {/* CTA Footer */}
      <section className="bg-light text-dark text-center py-5">
        <h2 className="fw-bold">Ready to Ride?</h2>
        <p>Book your test ride today and feel the thrill.</p>
        <Link to="/test" className='btn btn-danger'>TEST A DRIVE</Link>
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
  
  export default Home;
  