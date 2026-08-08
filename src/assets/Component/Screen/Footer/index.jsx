import { Row,Container,Col } from "react-bootstrap"
import logo from "../../../logo.png";
export function Footer()
{
    return(
        <>
      <Container fluid className="footer-section">
            <Row style={{    marginTop: "24px"}}>
                <Col md={3} sm={2}>
                <div >
                    <img src={logo} style={{width:"50px",height:"50px",borderRadius:"50%"}}/>
                    <p style={{fontSize:"10px"}}>Let's work together to reduce food waste
                        and built a better ,hunger-free india.
                    </p>
                </div>
                </Col>
                <Col md={3} sm={6}>
                <p><b>Quick Links</b></p>
                <h6 style={{fontSize:"7px"}}>Home</h6>
                 <h6 style={{fontSize:"7px"}}>Find Food</h6>
                  <h6 style={{fontSize:"7px"}}>Donate Food</h6>
                   <h6 style={{fontSize:"7px"}}>About us</h6>
                    <h6 style={{fontSize:"7px"}}>Contact</h6>
                </Col>
                 <Col md={3} sm={6}>
                <p><b>For Donars</b></p>
                <h6 style={{fontSize:"7px"}}>How to donate</h6>
                 <h6 style={{fontSize:"7px"}}>Food Guideliness</h6>
                  <h6 style={{fontSize:"7px"}}>Donor Benifits</h6>
                   <h6 style={{fontSize:"7px"}}>Sucess Stroies</h6>
                    <h6 style={{fontSize:"7px"}}>FAQs</h6>
                </Col>
                 <Col md={3} sm={6}>
                <p><b>Quick NGO's</b></p>
                 <h6 style={{fontSize:"7px"}}>Partner with us</h6>
                 <h6 style={{fontSize:"7px"}}>NGO Guidness</h6>
                  <h6 style={{fontSize:"7px"}}>Resources</h6>
                   <h6 style={{fontSize:"7px"}}>FAQs</h6>
                </Col>
                <hr></hr>
                <div style={{    display: "flex",
    gap: "62px",
    fontSize: "11px"}}>
                    <p>@2024 ResQbite. All rights reserved</p>
                    <p>Privacy Policy</p>
                    <p>Term & Condition</p>
                    <p>Made with ♥ in india</p>
                </div>
            </Row>
        </Container>
        
        </>
    )
}