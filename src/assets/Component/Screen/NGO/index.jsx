import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import "./ngo.css";
import { Header } from "../Header";
const members = [
  {
    id: 1,
    name: "Anjali Sharma",
    role: "NGO Coordinator",
    city: "Delhi",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    donations: 1280,
    experience: "4 Years",
    rating: "4.9",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Food Rescue Volunteer",
    city: "Chandigarh",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    donations: 940,
    experience: "3 Years",
    rating: "4.8",
  },
  {
    id: 3,
    name: "Priya Kapoor",
    role: "Food Inspector",
    city: "Jaipur",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    donations: 1520,
    experience: "5 Years",
    rating: "5.0",
  },
  {
    id: 4,
    name: "Aman Singh",
    role: "Community Leader",
    city: "Lucknow",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
    donations: 1115,
    experience: "4 Years",
    rating: "4.9",
  },
];

export  function NGOs() {
  return (
    <>
    <Header/>
      <section className="trustedHero">
        <Container>
          <h1>Our Trusted Members</h1>

          <p>
            Every member is verified to ensure safe food collection and
            transparent distribution across India.
          </p>

          <div className="heroCounter">

            <div>
              <h2>5000+</h2>
              <span>Verified Members</span>
            </div>

            <div>
              <h2>10000+</h2>
              <span>Meals Delivered</span>
            </div>

            <div>
              <h2>500+</h2>
              <span>NGO Partners</span>
            </div>

            <div>
              <h2>150+</h2>
              <span>Cities</span>
            </div>

          </div>

        </Container>
      </section>

      <Container className="py-5">

        <Row>

          {members.map((item) => (

            <Col lg={3} md={6} key={item.id} className="mb-4">

              <Card className="memberCard">

                <div className="profileBox">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="profileImage"
                  />

                  <Badge bg="success" className="verifyBadge">
                    ✔ Verified
                  </Badge>

                </div>

                <Card.Body>

                  <h4>{item.name}</h4>

                  <p className="role">{item.role}</p>

                  <hr />

                  <p>📍 {item.city}</p>

                  <p>⭐ {item.rating}</p>

                  <p>🎯 {item.experience}</p>

                  <p>🍱 {item.donations}+ Meals Managed</p>

                 

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

      </Container>

      <section className="joinSection">

        <Container>

          <h2>Become a Trusted Member</h2>

          <p>
            Join ResQBite and help us reduce food waste while feeding people
            in need.
          </p>

          <Button variant="light" size="lg">
            Join Our Team
          </Button>

        </Container>

      </section>
    </>
  );
}