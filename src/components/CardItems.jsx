import React, { useState } from "react";
import { Button, Card, Modal, Row, Col } from "react-bootstrap";
import SERVER_URL from "../../Services/ServerUrl";
import { Link } from "react-router-dom";

function CardItems({ proj }) {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Card
        style={{ width: "100%", cursor: "pointer" }}
        onClick={handleShow}
        className="m-2 shadow"
      >
        <Card.Img
          className="img-fluid"
          style={{ height: "300px" }}
          variant="top"
          src={`${SERVER_URL}/uploads/${proj?.prjctImg}`}
        />
        <Card.Body>
          <Card.Title>{proj?.title}</Card.Title>
        </Card.Body>
      </Card>

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold text-success">{proj?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col>
              <img
                className="img-fluid"
                style={{ maxHeight: "200px" }}
                src={`${SERVER_URL}/uploads/${proj?.prjctImg}`}
                alt={proj?.title}
              />
            </Col>
            <Col>
              <h5>Language: {proj?.language}</h5>
              <p>{proj?.overview}</p>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Link to={`/project-details/${proj._id}`}>
            <Button variant="primary">View More...</Button>
          </Link>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default CardItems;
