// import React from 'react'
// import { Button, Col, Row } from 'react-bootstrap'
// import { Link } from 'react-router-dom'

// function Footer() {
//   return (
//    <>
//   <div className='container-fluid bg-light py-2'>

// <Row className='p-5'>

//   <Col sm={12} md={4}>
//     <h4 className='text-success'><i className="fa-solid fa-circle-play" ></i>{' '}Project Fair</h4>
//     <p style={{ textAlign: "justify" }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci aliquam dignissimos assumenda nostrum praesentium quasi doloremque dolorem voluptatum perspiciatis
//       officiis eveniet rem nemo laborum aliquid distinctio, illum beatae saepe ducimus.</p>
//   </Col>

//   <Col sm={12} md={2} className='text-center'>
//     <h4>links</h4>
//     <div className='d-flex flex-column text-success justify-content-start align-items-start ms-5'>
//       <Link to={'/'} className='text-success' style={{ textDecoration: "none" }}>Home</Link>
//       <Link to={'/Auth'} className='text-success' style={{ textDecoration: "none" }}>Auth</Link>
//       <Link to={'/dashboard'} className='text-success'  style={{ textDecoration: "none" }}>dashboard</Link>
//       <Link to={'/project'} className='text-success'  style={{ textDecoration: "none" }}>project</Link>
//     </div>
//   </Col>
//   <Col sm={12} md={2} className='text-center'>
//     <h4>Guides</h4>
//     <div className='d-flex flex-column justify-content-start align-items-start ms-3'>
//       <Link  className='text-success' to={'https://react.dev/'} style={{ textDecoration: "none" }}>React</Link>
//       <Link  className='text-success' to={'https://react-bootstrap.netlify.app/'} style={{ textDecoration: "none" }}>React Bootstrap</Link>
//       <Link  className='text-success' to={''} style={{ textDecoration: "none" }}>Watch Router</Link>
//     </div>
//   </Col>
//   <Col sm={12} md={4}>
//     <h4>Contact Us</h4>
//     <div className='d-flex'>
//       <input type="email" placeholder='Enter your Email ID' className='form-control' />
//       <Button variant="success" className='ms-2'>Submit</Button>
//     </div>
//     <div className='d-flex mt-2'>

//       <i class="fa-brands fa-facebook"></i>
//       <i class="fa-brands fa-twitter ms-3"></i>
//       <i class="fa-brands fa-instagram ms-3"></i>
//       <i class="fa-brands fa-linkedin ms-3"></i>
//       <i class="fa-brands fa-github ms-3"></i>
//       <i class="fa-solid fa-phone ms-3"></i>

//     </div>
//   </Col>

// </Row>

// <h6 className='text-center'>MediaPlayer 2024 @ All Rights Recived</h6>

// </div>
//    </>
//   )
// }

// export default Footer

import React from "react";
import { Button, Col, Row, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="bg-light py-4">
      <Container>
        <Row className="g-4">
          {/* About Section */}
          <Col xs={12} md={6} lg={4}>
            <h4 className="text-success mb-3">
              <i className="fa-solid fa-circle-play"></i> Project Hub
            </h4>
            <p style={{ textAlign: "justify" }}>
              Project Hub is your platform to showcase and explore amazing
              projects from developers worldwide. Connect with like-minded
              creators, collaborate on ideas, and bring your projects to life.
              Discover innovative solutions, learn from others, and grow your
              skills in a supportive community.
            </p>
          </Col>

          {/* Links Section */}
          <Col xs={6} md={3} lg={2}>
            <h4 className="mb-3">Links</h4>
            <div className="d-flex flex-column gap-2">
              <Link to={"/"} className="text-success text-decoration-none">
                Home
              </Link>
              <Link to={"/Auth"} className="text-success text-decoration-none">
                Auth
              </Link>
              <Link
                to={"/dashboard"}
                className="text-success text-decoration-none"
              >
                Dashboard
              </Link>
              <Link
                to={"/project"}
                className="text-success text-decoration-none"
              >
                Project
              </Link>
            </div>
          </Col>

          {/* Guides Section */}
          <Col xs={6} md={3} lg={2}>
            <h4 className="mb-3">Guides</h4>
            <div className="d-flex flex-column gap-2">
              <a
                className="text-success text-decoration-none"
                href="https://react.dev/"
                target="_blank"
                rel="noopener noreferrer"
              >
                React
              </a>
              <a
                className="text-success text-decoration-none"
                href="https://react-bootstrap.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                React Bootstrap
              </a>
              <a
                className="text-success text-decoration-none"
                href="https://reactrouter.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                React Router
              </a>
            </div>
          </Col>

          {/* Contact Section */}
          <Col xs={12} md={12} lg={4}>
            <h4 className="mb-3">Contact Us</h4>
            <div className="d-flex flex-column flex-sm-row gap-2 mb-3">
              <input
                type="email"
                placeholder="Enter your Email ID"
                className="form-control flex-grow-1"
              />
              <Button variant="success" className="text-nowrap">
                Submit
              </Button>
            </div>
            <div className="d-flex gap-3 fs-5">
              <a href="#" className="text-success">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="#" className="text-success">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="text-success">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="text-success">
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a href="#" className="text-success">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="#" className="text-success">
                <i className="fa-solid fa-phone"></i>
              </a>
            </div>
          </Col>
        </Row>

        <hr className="my-4" />

        <p className="text-center mb-0">
          MediaPlayer 2024 © All Rights Reserved
        </p>
      </Container>
    </div>
  );
}

export default Footer;
