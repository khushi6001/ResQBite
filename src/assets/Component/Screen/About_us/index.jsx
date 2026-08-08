import "./About.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Header } from "../Header";
export function About_us()
{
    return(
        <>
        <Header/>
        <section className="about-hero">
        <Container>
          <Row className="align-items-center">

            <Col md={6}>
              <h1>About Us</h1>

              <p>
                We connect food donors with NGOs and people in need,
                helping reduce food waste and fight hunger.
              </p>

              <Button className="about-btn">
                Learn More
              </Button>

            </Col>

            <Col md={6} className="text-center">
 <img
  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80"
  alt="About Us"
  className="about-image"
/>
              {/* <img
                src={about}
                alt="About"
                className=""
              /> */}
            </Col>

          </Row>
        </Container>
      </section>

      {/* Mission */}

      <section className="mission">
        <Container>

          <h2 className="text-center mb-5">
            Our Mission
          </h2>

          <Row>

            <Col md={4}>
              <div className="mission-card">
                <h3>🌱 Save Food</h3>

                <p>
                  Reduce food waste by collecting surplus food
                  from homes, restaurants and events.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="mission-card">
                <h3>❤️ Help People</h3>

                <p>
                  Deliver fresh food safely to people
                  who need it most.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="mission-card">
                <h3>🤝 Build Community</h3>

                <p>
                  Encourage people and organizations
                  to donate and support society.
                </p>
              </div>
            </Col>

          </Row>

        </Container>
      </section>

      <section className="why-us">

        <Container>

          <Row className="align-items-center">
            <img
  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
  alt="Our Team"
  className="about-image"
/>

            <Col md={6}>

              <h2>Why Choose Us?</h2>

              <ul>
                <li>✔ Easy Food Donation</li>
                <li>✔ Trusted NGO Partners</li>
                <li>✔ Fast Pickup</li>
                <li>✔ Reduce Food Waste</li>
                <li>✔ Secure & Reliable Platform</li>
              </ul>

            </Col>

          </Row>

        </Container>

      </section>
        
        </>
    )
}











