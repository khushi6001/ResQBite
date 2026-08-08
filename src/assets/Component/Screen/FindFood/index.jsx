import { useState } from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { foodData } from "../Data";
import { Footer } from "../Footer";
import { Header } from "../Header";
import "./FindFood.css"
export function FindFood() {
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState(foodData);
function changehandler()
{
  alert(" ✅ Request accepted!!")
}
  const handleSearch = () => {
    const value = search.trim().toLowerCase();

    if (value === "") {
      setFilteredData(foodData);
      return;
    }

    const result = foodData.filter((item) => {
      return (
        item.restaurant.toLowerCase().includes(value) ||
        item.foodName.toLowerCase().includes(value) ||
        item.location.toLowerCase().includes(value)
      );
    });

    setFilteredData(result);
    console.log(result)
  };

  return (
    <>
    <Header/>
      <Container className="py-5">

        <h2 className="text-center text-success mb-4">
          Find Food Near You
        </h2>

        {/* Search Bar */}

        <Row className="justify-content-center mb-5">
          <Col md={8}>
            <Form.Control
              type="text"
              placeholder="Search Restaurant, Food or Location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Col>

          <Col md={2}>
            <Button
              variant="success"
              className="w-100"
              onClick={handleSearch}
            >
              Search
            </Button>
          </Col>
        </Row>

        {/* Cards */}
        <Row>
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <Col lg={4} md={6} className="mb-4" key={item.id}>
                {console.log(item)}
                <Card className="h-100 shadow-sm">

                  <Card.Img
                    variant="top"
                    src={item.image}
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  <Card.Body>
                    <Card.Title className="text-success">
                      {item.restaurant}
                    </Card.Title>
                    <Card.Text>
                      <strong>Food :</strong> {item.foodName}
                    </Card.Text>
                    <Card.Text>
                      <strong>Quantity :</strong> {item.quantity}
                    </Card.Text>

                    <Card.Text>
                      <strong>Location :</strong> {item.location}
                    </Card.Text>

                    <Card.Text>
                      <strong>Available Till :</strong> {item.availableUntil}
                    </Card.Text>

                    <Card.Text>
                      <strong>Contact :</strong> {item.contact}
                    </Card.Text>

                    <Button variant="success" className="w-100" onClick={changehandler}>
                      Request Food
                    </Button>

                  </Card.Body>

                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <h3 className="text-center text-danger">
                No Food Found
              </h3>
            </Col>
          )}
        </Row>
      </Container>
    </>
  );
}