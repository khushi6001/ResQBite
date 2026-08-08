import { Col, Row, Container, Form, FormLabel, FormControl, Button, FormCheck } from "react-bootstrap";
import { FaUsers } from "react-icons/fa";
import { Formik } from "formik";
import { useFormik } from "formik";
import './Login.css'
import * as yup from "yup";
export function Login() {
    const initialValues = ({
        email: "",
        password: ""
    })
    const Formik = useFormik({
        initialValues,
        validationSchema: yup.object({
            email: yup.string().email("valid").required("please enter email"),
            password: yup.string().required(" please enter password").max(8, "Password must be 8 characters")
        }),
        onSubmit: ((values) => {
            alert("data is submitted")
        })
    })
    return (
        <>
            <Container fluid className="login-page">
                <Row className="justify-content-center align-items-center min-vh-100">
                    <Col md={5} lg={4}>
                        <div className="login-card">

                            <div className="text-center mb-4">
                                <div className="logo">
                                    <FaUsers size={50} />
                                </div>
                                <h2>Employee Management System</h2>
                                <p>Welcome Please Login to your account.</p>
                            </div>
                            <Form onSubmit={Formik.handleSubmit}>
                                <FormLabel>Email</FormLabel>
                                <FormControl type="emial" placeholder="Enter Email" {...Formik.getFieldProps("email")} />
                                <span style={{ color: "red" }}>{Formik.touched.email && Formik.errors.email}</span><br />
                                <FormLabel>Password</FormLabel>
                                <FormControl type="password" placeholder="Enter Password" {...Formik.getFieldProps("password")} />
                                <span style={{ color: "red" }}>{Formik.touched.password && Formik.errors.password}</span><br />
                                <FormCheck type="checkbox" />Remember me<br />
                                <Button type="submit">Click</Button>
                                    <a href="#">Forgot Password?</a>
                    </Form>
                </div>
            </Col>
        </Row >
        </Container >

        </>
    )
}
















//                 </div>
//                 </div>

//             </Col>
//         </Row>
//     </Container>
// </>