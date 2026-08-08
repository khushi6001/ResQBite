import Image from "react-bootstrap/Image";
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { whyChooseUs } from "../Data";
import cup from "../../../cup.jpg";
import { Footer } from "../Footer";
import { Header } from "../Header";
import {
  FaChevronRight,
  FaChevronLeft,
  FaArrowRight,
   FaUtensils,
   FaUsers,
   FaBuilding,
   FaMapMarkerAlt,
   FaFacebookF,
   FaTwitter,
   FaInstagram
} from "react-icons/fa";
import { howItWorksData } from "../Data";
import { useState } from "react";
import { categoryData } from "../Data";
import ReactCountryFlag from "react-country-flag";
import "./Home.css"
export function Home() {
 const [startIndex, setStartIndex] = useState(0);
  const visibleCards = 6;
  const nextSlide = () => {
    if (startIndex < categoryData.length - visibleCards) {
      setStartIndex(startIndex + 1);
    }
  };
const handleSubscribe = () => {
  alert("✅ Successfully Subscribed!");
};
  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };
  return (
    <>
    <Header/>
      <Container fluid>
        <Row>
          <Col md={12} style={{ position: "relative", padding: 0 }}>
            <Image src={cup} alt="banner" loading="lazy" fluid style={{
              width: "100%", height: "85vh",
              objectFit: "cover"
            }} />
            <div
              style={{ position: "absolute", top: "20%", left: "5%", color: "black", }}
            >
              <p style={{ fontSize: "12px" }}>
  <ReactCountryFlag
    countryCode="IN"
    svg
    style={{
      width: "1.3em",
      height: "1.3em",
      marginRight: "6px",
    }}
  />
  <b>India's Food Sharing Platform</b>
</p>

              <h1
                style={{
                  color: "#16a34a",
                  fontSize: "55px",
                  fontWeight: "bold",
                }}
              >
                ResQbite
              </h1>

              <p style={{ maxWidth: "450px", fontSize: "18px" }}>
                Save surplus food and help people in need. Together we can
                reduce food waste.
              </p>
            </div>

          </Col>
        </Row>
        <Row className="mt-5">
          <Col md={12}>
            <h2 className="text-center mb-5">
              Why Choose Us
            </h2>
            <Row>
              {whyChooseUs.map((chose, index) => {
                const Ico = chose.icon;
                return (
                  <Col lg={3} md={6} sm={12} className="mb-3" key={index}>
                    <Card
                      style={{
                        height: "220px",
                        textAlign: "center",
                        border: "1px solid #E8ECEF",
                        backgroundColor: "#F7FBF8",
                        borderRadius: "10px",
                        padding: "15px",
                      }}
                    >
                      <Card.Body>

                        <div
                          style={{
                            width: "70px",
                            height: "70px",
                            margin: "auto",
                            borderRadius: "50%",
                            background: "#fff",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            marginBottom: "15px",
                          }}
                        >
                          <Ico size={30} color={chose.color} />
                        </div>

                        <Card.Title>{chose.title}</Card.Title>

                        <Card.Text>
                          {chose.description}
                        </Card.Text>

                      </Card.Body>
                    </Card>

                  </Col>

                );
              })}

            </Row>

          </Col>

        </Row>
         <h2 className="text-center mt-5 mb-5">
              Browse Food Categories
            </h2>
      <div className="category-wrapper">
  <button className="slider-btn left-btn" onClick={prevSlide}>
    <FaChevronLeft />
  </button>

  <div className="category-container">
    {categoryData
      .slice(startIndex, startIndex + visibleCards)
      .map((item) => (
        <div className="category-card" key={item.id}>
          <img src={item.image} alt={item.name} />
          <h6>{item.name}</h6>
        </div>
      ))}
  </div>

  <button className="slider-btn right-btn" onClick={nextSlide}>
    <FaChevronRight />
  </button>
</div>
<h2 className="text-center mt-5 mb-5">
        How It Works
            </h2>
    <div className="how-work-container">
  {howItWorksData.map((item, index) => {
    const Icon = item.icon;

    return (
      <React.Fragment key={item.id}>
        <div className="work-card">
          <div
            className="icon-circle"
            style={{ background: item.bgColor }}
          >
            <Icon size={30} color={item.color} />
          </div>

          <h5>{item.title}</h5>
          <p>{item.description}</p>
        </div>

        {index !== howItWorksData.length - 1 && (
          <FaArrowRight className="arrow" />
        )}
      </React.Fragment>
    );
  })}
</div>
 <div className="stats-section">
        <div className="overlay">

          <div className="stat-box">
            <FaUtensils className="stat-icon" />
            <h2>12,500+</h2>
            <p>Meals Saved</p>
          </div>

          <div className="stat-box">
            <FaUsers className="stat-icon" />
            <h2>5,000+</h2>
            <p>Happy Donors</p>
          </div>

          <div className="stat-box">
            <FaBuilding className="stat-icon" />
            <h2>250+</h2>
            <p>NGO Partners</p>
          </div>

          <div className="stat-box">
            <FaMapMarkerAlt className="stat-icon" />
            <h2>30+</h2>
            <p>Cities</p>
          </div>

        </div>
      </div>

      {/* Footer */}

      <footer className="footer">

        <div className="footer-grid">

          <div>
            <h3 className="logo">
              🍃 ResQBite
            </h3>

            <p>
              Join us in reducing food waste and feeding people
              in need.
            </p>

            <div className="social">
              <FaFacebookF />
              <FaTwitter />
              <FaInstagram />
            </div>

          </div>

          <div>
            <h5>Quick Links</h5>

            <ul>
              <li>Home</li>
              <li>Find Food</li>
              <li>Donate Food</li>
              <li>NGO Partners</li>
              <li>About Us</li>
              <li>Contact</li>
            </ul>

          </div>

          <div>

            <h5>For Donors</h5>

            <ul>
              <li>How to Donate</li>
              <li>Food Guidelines</li>
              <li>Donor Benefits</li>
              <li>Success Stories</li>
              <li>FAQs</li>
            </ul>

          </div>

          <div>

            <h5>Newsletter</h5>

            <p>Subscribe for updates</p>

            <div className="newsletter">

             <input type="email" placeholder="Enter your email" />
<button onClick={handleSubscribe}>Subscribe</button>

            </div>

          </div>

        </div>

        <hr />

        <div className="bottom-footer">

          <p>
            © 2026 ResQBite. All Rights Reserved.
          </p>

          <p>Made with ❤️ in India</p>

        </div>

      </footer>
      </Container>
    </>
  );
}

























