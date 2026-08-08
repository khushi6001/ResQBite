import { Card, Row, Col, Form, Button, Container } from "react-bootstrap";
import "./Contact.css";
import { Header } from "../Header";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";
import { Formik, useFormik } from "formik";
import * as yup from "yup";
import { useEffect, useState } from "react";
export function Conatct_us() {
  useEffect(() => {
    localStorage.setItem("name", "khushi")
  }, [])
  const initialValues = ({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const formik = useFormik({
    initialValues,
    validationSchema: yup.object({
      name: yup.string().required("Name is required").matches(/^[A-Za-z\s]+$/, "Name cannot contain numbers"),
      email: yup
        .string()
        .email("Invalid email").matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          "Enter a valid email address")
        .required("Email is required"),
      subject: yup.string().required("Subject is required"),
      message: yup.string().required("Message is required"),
    }),
    onSubmit: (values) => {
      console.log(values);
      alert("Food Donated Successfully");
      localStorage.setItem("data", JSON.stringify(values));
    },
  });
  return (
    <>
    <Header/>
      <section className="contact-hero">
        <Container>
          <Row className="align-items-center">

            <Col md={6}>
              <h1>Contact Us</h1>

              <p>
                We'd love to hear from you.
                Reach out for food donations,
                support or any queries.
              </p>
            </Col>

            <Col md={6} className="text-center">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e"
                alt="Vegetables"
                className="hero-image"
              />
            </Col>

          </Row>
        </Container>
      </section>

      {/* Contact Section */}

      <section className="contact-section">

        <Container>

          <Row>

            {/* Left Side */}

            <Col lg={4}>

              <Card className="contact-card">

                <h3>Get In Touch</h3>

                <div className="info-box">
                  <FaMapMarkerAlt className="icon" />

                  <div>
                    <h5>Address</h5>

                    <p>
                      Yamuna Nagar,
                      Haryana,
                      India
                    </p>
                  </div>
                </div>

                <div className="info-box">

                  <FaPhoneAlt className="icon" />

                  <div>
                    <h5>Phone</h5>

                    <p>+91 9876543210</p>
                  </div>

                </div>

                <div className="info-box">

                  <FaEnvelope className="icon" />

                  <div>
                    <h5>Email</h5>

                    <p>
                      support@savegoodfood.com
                    </p>
                  </div>

                </div>

                <div className="info-box">

                  <FaClock className="icon" />

                  <div>
                    <h5>Working Hours</h5>

                    <p>
                      Monday - Saturday
                      <br />
                      9 AM - 6 PM
                    </p>

                  </div>

                </div>

              </Card>

            </Col>

            {/* Right Side */}

            <Col lg={8}>

              <Card className="form-card">

                <h3>Send Us A Message</h3>

                <Form onSubmit={formik.handleSubmit}>
                  <Row>

                    <Col md={6}>
                      <Form.Group className="mb-3">

                        <Form.Label>
                          Full Name
                        </Form.Label>

                        <Form.Control
                          type="text"
                          placeholder="Enter Name"
                          {...formik.getFieldProps("name")}
                        />
                        <p style={{ color: "red" }}>{formik.touched.name && formik.errors.name}</p>
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group className="mb-3">

                        <Form.Label>
                          Email
                        </Form.Label>

                        <Form.Control
                          type="email"
                          placeholder="Enter Email"
                          {...formik.getFieldProps("email")}
                        />
                        <p style={{ color: "red" }}>{formik.touched.email && formik.errors.email}</p>
                      </Form.Group>
                    </Col>

                  </Row>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Subject
                    </Form.Label>

                    <Form.Control
                      type="text"
                      placeholder="Enter Subject"
                      {...formik.getFieldProps("subject")}
                    />
                    <p style={{ color: "red" }}>{formik.touched.subject && formik.errors.subject}</p>
                  </Form.Group>

                  <Form.Group className="mb-4">

                    <Form.Label>
                      Message
                    </Form.Label>

                    <Form.Control
                      as="textarea"
                      rows={6}
                      placeholder="Write Message..."
                      {...formik.getFieldProps("message")}
                    />
                    <p style={{ color: "red" }}>{formik.touched.message && formik.errors.message}</p>
                  </Form.Group>

                  <Button
                    type="submit"
                  >
                    Send Message
                  </Button>

                </Form>

              </Card>

            </Col>

          </Row>

        </Container>

      </section>

      {/* Google Map */}

      <section className="map-section">

        <Container>

          <iframe
            title="map"
            src="https://www.google.com/maps?q=Yamuna%20Nagar&output=embed"
            width="100%"
            height="400"
            style={{ border: "0", borderRadius: "15px" }}
            loading="lazy"
          ></iframe>

        </Container>

      </section>

    </>
  )
}




















