import { Container, Row, Col, Form, Button } from "react-bootstrap";
import log from "../../../formlogo.png";
import { donateFoodFields } from "../Data/formdata";
import { useFormik } from "formik";
import * as yup from "yup";
import "./Donate.css";
import { Card } from "react-bootstrap";
import { Header } from "../Header";
export function DonateFood() {
   const formik = useFormik({
    initialValues: {
      foodName: "",
      foodType: "",
      quantity: "",
      availableUntil: "",
      pickupAddress: "",
      foodImage: "",
      description: "",
      contactNumber: "",
    },

    validationSchema: yup.object({
      foodName: yup.string().required("Food Name is required").matches(/^[A-Za-z\s]+$/, "Name cannot contain numbers or special characters"),
      foodType: yup.string().required("Food Type is required").matches(/^[A-Za-z\s]+$/, "Name cannot contain numbers or special characters"),
      quantity: yup.string().required("Quantity is required"),
      availableUntil: yup.string().required("Available Until is required"),
      pickupAddress: yup.string().required("Pickup Address is required"),
      foodImage: yup.string().required("Food Image is required"),
      description: yup.string().required("Description is required"),
      contactNumber: yup
        .string()
        .matches(/^[0-9]{10}$/, "Enter valid number")
        .required("Contact Number is required"),
    }),
    onSubmit: (values) => {
      console.log(values);
      localStorage.setItem("contact",JSON.stringify(values))
      alert("Food Donated Successfully");
    },
  });

  return (
    <>
      <Header/>
      <Container fluid className="donate-container">
      <Row className="donate-card" style={{    marginLeft: "-33px",
    marginTop: "-22px"}}>

        <Col md={6} className="left-side">

          <h2 style={{fontSize:"23px",marginLeft:"-185px"}}>Donate Food</h2>

          <p style={{fontSize:"12px"}}>
            Share your extra food with those in need and reduce food waste.
          </p>

          <img src={log} alt="food" className="donate-image" />
            <Card
                      style={{
                        height: "90px",
                        textAlign: "center",
                        border: "1px solid #E8ECEF",
                        backgroundColor: "#F7FBF8",
                        borderRadius: "10px",
   }}
                    >
                      <Card.Body>
                        <Card.Title style={{fontSize:"15px"}}>Your donation can help feed someone in need </Card.Title>
                        <Card.Text style={{fontSize:"12px"}}>
                        Together we can create a hunger free community
                        </Card.Text>

                      </Card.Body>
                    </Card>

        </Col>

        <Col md={6} className="right-side" style={{    marginTop: "-6px"}}>

          <h3>Donate Food</h3>

          <p className="subtitle" style={{fontSize:"12px"}}>
            Fill in the details below to donate food.
          </p>

         <Form onSubmit={formik.handleSubmit}>

  <Row>
    {/* Food Name */}
    <Col md={6}>
      <Form.Group className="mb-3">
        <Form.Label>Food Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter food name"
          {...formik.getFieldProps("foodName")}
        />
        <small className="text-danger">
          {formik.touched.foodName && formik.errors.foodName}
        </small>
      </Form.Group>
    </Col>

    {/* Food Type */}
    <Col md={6}>
      <Form.Group className="mb-3">
        <Form.Label>Food Type</Form.Label>
        <Form.Select {...formik.getFieldProps("foodType")}>
          <option>Select Food Type</option>
          <option>Veg</option>
          <option>Non-Veg</option>
        </Form.Select>
         <small className="text-danger">
          {formik.touched.foodType && formik.errors.foodType}
        </small>
      </Form.Group>
    </Col>

    {/* Quantity */}
    <Col md={6}>
      <Form.Group className="mb-3">
        <Form.Label>Quantity</Form.Label>
        <Form.Control
          type="text"
          placeholder="e.g. 20 Plates"
          {...formik.getFieldProps("quantity")}
        />
          <small className="text-danger">
          {formik.touched.quantity && formik.errors.quantity}
        </small>
      </Form.Group>
    </Col>

    {/* Date */}
    <Col md={6}>
      <Form.Group className="mb-3">
        <Form.Label>Available Until</Form.Label>
        <Form.Control
          type="datetime-local"
          {...formik.getFieldProps("availableUntil")}
        />
          <small className="text-danger">
          {formik.touched.availableUntil && formik.errors.availableUntil}
        </small>
      </Form.Group>
    </Col>

    {/* Pickup Address */}
    <Col md={12}>
      <Form.Group className="mb-3">
        <Form.Label>Pickup Address</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter pickup address"
          {...formik.getFieldProps("pickupAddress")}
        />
          <small className="text-danger">
          {formik.touched.pickupAddress && formik.errors.pickupAddress}
        </small>
      </Form.Group>
    </Col>

    {/* Food Image */}
    <Col md={4}>
      <Form.Group className="mb-3">
        <Form.Label>Food Image</Form.Label>
        <Form.Control
          type="file"
          name="foodImage"
        />
          <small className="text-danger">
          {formik.touched.pickupAddress && formik.errors.pickupAddress}
        </small>
      </Form.Group>
    </Col>

    {/* Description */}
    <Col md={8}>
      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          placeholder="Describe the food"
          {...formik.getFieldProps("description")}
        />
          <small className="text-danger">
          {formik.touched.description && formik.errors.description}
        </small>
      </Form.Group>
    </Col>

    {/* Contact */}
    <Col md={12}>
      <Form.Group className="mb-4">
        <Form.Label>Contact Number</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter contact number"
          {...formik.getFieldProps("contactNumber")}
        />
          <small className="text-danger">
          {formik.touched.contactNumber && formik.errors.contactNumber}
        </small>
      </Form.Group>
    </Col>

    <Col md={12}>
      <button className="submit-btn">
        Submit Donation
      </button>
    </Col>

  </Row>

</Form>

        </Col>

      </Row>

    </Container>
    </>
    
  );
}