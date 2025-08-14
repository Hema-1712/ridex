import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import aimage1 from '../assets/images/g1.jpg';
import aimage2 from '../assets/images/g2.jpg';
import aimage3 from '../assets/images/g3.jpg';
import aimage4 from '../assets/images/g4.jpg';
import aimage5 from '../assets/images/g5.jpg';
import aimage6 from '../assets/images/g6.jpg';
import aimage7 from '../assets/images/g7.jpg';
import aimage8 from '../assets/images/g8.jpg';
import aimage9 from '../assets/images/g9.jpg';
import aimage10 from '../assets/images/g10.jpg';
import aimage11 from '../assets/images/g11.jpg';
import aimage12 from '../assets/images/g12.jpg';

import image from '../assets/images/a.jpg';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Bike() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const plans = [
    { months: 6, interest: "0%", monthly: "₹15,000", downPayment: "₹50,000" },
    { months: 12, interest: "6%", monthly: "₹8,200", downPayment: "₹40,000" },
    { months: 24, interest: "8%", monthly: "₹4,500", downPayment: "₹35,000" },
  ];
  const bikes = [
    {
      name: "Yamaha R15 V4",
      image: aimage1,
      price: "₹1,80,000",
      specs: "155cc | 6-Speed | ABS",
    },
    {
      name: "Royal Enfield",
      image: aimage2,
      price: "₹1,50,000",
      specs: "349cc | 5-Speed | Disc Brakes",
    },
    {
      name: "Royal Enfield 390",
      image:aimage3,
      price: "₹3,97,000",
      specs: "373cc | 6-Speed | ABS",
    },
    {
      name: "R1 Bike 390",
      image:aimage4,
      price: "₹2,97,000",
      specs: "323cc | 6-Speed | ABS",
    },{
      name: "Black Color Yamaha",
      image:aimage5,
      price: "₹1,97,000",
      specs: "333cc | 6-Speed | ABS",
    },{
      name: "KTM Duke 390",
      image:aimage6,
      price: "₹2,97,000",
      specs: "373cc | 6-Speed | ABS",
    },{
      name: "Red Color Honda Scooty",
      image:aimage7,
      price: "₹97,000",
      specs: "373cc | 6-Speed | ABS",
    },{
      name: "Yellow Color Pepsy Scooty",
      image:aimage8,
      price: "₹1,97,000",
      specs: "373cc | 6-Speed | ABS",
    },{
      name: "Honda Hero CC",
      image:aimage9,
      price: "₹1,50,000",
      specs: "373cc | 6-Speed | ABS",
    },{
      name: "Brown Color Royal Enfield",
      image:aimage10,
      price: "₹4,97,000",
      specs: "373cc | 6-Speed | ABS",
    },{
      name: "Blue Color KTM Duke",
      image:aimage11,
      price: "₹3,50,000",
      specs: "373cc | 6-Speed | ABS",
    },{
      name: "White Color Bullet",
      image:aimage12,
      price: "₹3,97,000",
      specs: "373cc | 6-Speed | ABS",
    },
  ];
 const specs = [
    { label: "Top Speed", value: "180 km/h" },
    { label: "0-60 km/h", value: "4.2 seconds" },
    { label: "Mileage (City)", value: "35 km/l" },
    { label: "Mileage (Highway)", value: "40 km/l" },
    { label: "Fuel Tank Capacity", value: "15 Litres" },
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
                                    <img src={image} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>



    </div>
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Our Bike Models</h2>
        <div className="row g-4">
          {bikes.map((bike, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="card h-100 shadow-sm">
                <img src={bike.image} className="img-fluid" alt={bike.name} />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{bike.name}</h5>
                  <p className="text-muted mb-1">{bike.specs}</p>
                  <p className="fw-bold">{bike.price}</p>
                  <button className="btn btn-danger fw-bold">
                    Book Test Ride
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
 <section className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Easy EMI Plans/Easy Finance Options</h2>
        <p className="mb-5">
          Make your dream bike yours with our flexible financing options.
        </p>
    <p>Low-interest EMI plans to make your dream bike yours today.</p>
        <div className="row g-4">
          {plans.map((plan, index) => (
            <div key={index} className="col-md-4">
              <div className="card bg-dark text-light shadow border-0 h-100">
                <div className="card-body">
                  <h4 className="fw-bold">{plan.months} Months</h4>
                  <p className="text-light">Interest Rate: {plan.interest}</p>
                  <p>Monthly EMI: <strong>{plan.monthly}</strong></p>
                  <p>Down Payment: <strong>{plan.downPayment}</strong></p>
                  <button className="btn btn-danger fw-bold mt-3">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-dark small">
          *EMI amounts are indicative and subject to credit approval.
        </p>
      </div>
    </section>
    


    <section className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Performance at a Glance</h2>
        <p className="mb-5 text-dark">
          Experience unmatched performance and efficiency, built for both thrill and economy.
        </p>

        <div className="row g-4 justify-content-center">
          {specs.map((spec, index) => (
            <div className="col-md-4 col-sm-6" key={index}>
              <div className="border p-4 rounded shadow-sm h-100">
                <h5 className="fw-bold">{spec.label}</h5>
                <p className="text-danger fw-bold fs-5">{spec.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
      <section className="py-5 bg-light text-dark text-center">
  <div className="container">
    <h2 className="fw-bold mb-3">Need Help?</h2>
    <p>Our support team is here to assist you with bookings, test rides, or service queries.</p>
    <button className="btn btn-danger fw-bold">Contact Support</button>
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
  
  export default Bike;
  