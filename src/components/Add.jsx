import React, { useState, useEffect, useContext } from "react";
import { Col, Row, Button, Modal, FloatingLabel, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import img from "../assets/img.png";
import { addProject } from "../../Services/allApi";
import { addResponseContext } from "../contexts/ContextApi";

function Add() {
  const { addResponse, setAddResponse } = useContext(addResponseContext);

  const [show, setShow] = useState(false);
  const [isValidFile, setIsValidFile] = useState(false);
  const [preview, setPreview] = useState(img);

  const [projectDetails, setProjectDetails] = useState({
    title: "",
    language: "",
    github: "",
    link: "",
    overview: "",
    prjctImg: "",
  });

  const handleClose = () => {
    setShow(false);
    setProjectDetails({
      title: "",
      language: "",
      github: "",
      link: "",
      overview: "",
      prjctImg: "",
    });
    setPreview(img);
  };

  const handleShow = () => setShow(true);

  // ✅ Validate image type
  useEffect(() => {
    if (
      projectDetails.prjctImg &&
      (projectDetails.prjctImg.type === "image/png" ||
        projectDetails.prjctImg.type === "image/jpg" ||
        projectDetails.prjctImg.type === "image/jpeg")
    ) {
      setIsValidFile(true);
      setPreview(URL.createObjectURL(projectDetails.prjctImg));
    } else if (projectDetails.prjctImg) {
      setIsValidFile(false);
      setProjectDetails({ ...projectDetails, prjctImg: "" });
      setPreview(img);
    }
  }, [projectDetails.prjctImg]);

  // ✅ Add project to database
  const handleAddProject = async () => {
    const { title, language, github, link, overview, prjctImg } = projectDetails;

    if (title && language && github && link && overview && prjctImg) {
      const reqBody = new FormData();
      reqBody.append("title", title);
      reqBody.append("language", language);
      reqBody.append("github", github);
      reqBody.append("link", link);
      reqBody.append("overview", overview);
      reqBody.append("prjctImg", prjctImg);

      const token = sessionStorage.getItem("token");

      if (token) {
        const reqHeader = {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`, // ✅ Corrected spelling
        };

        try {
          const result = await addProject(reqBody, reqHeader);
          console.log(result);

          if (result.status === 200) {
            toast.success("Project added successfully!");
            handleClose();
            setAddResponse(result.data);
          } else {
            toast.error(result.response?.data || "Something went wrong");
          }
        } catch (err) {
          console.log(err);
          toast.error("Server error. Try again later.");
        }
      } else {
        toast.warning("Please log in first!");
      }
    } else {
      toast.warning("Please fill all fields!");
    }
  };

  return (
    <>
      <div className="mb-2">
        <Button className="shadow" onClick={handleShow} variant="success">
          <i className="fa-solid fa-plus"></i> New Project
        </Button>
      </div>

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>New Project Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col lg={5}>
              <label>
                <input
                  type="file"
                  style={{ display: "none" }}
                  onChange={(e) =>
                    setProjectDetails({
                      ...projectDetails,
                      prjctImg: e.target.files[0],
                    })
                  }
                />
                <img style={{ height: "320px", width: "20rem" }} src={preview} alt="" />
              </label>
              {!isValidFile && (
                <div className="text-danger text-center" style={{ fontSize: "14px" }}>
                  **Upload only the following file types: jpg, jpeg, png**
                </div>
              )}
            </Col>

            <Col lg={7} className="p-2">
              <FloatingLabel
                controlId="floatingTitle"
                label="Project Title"
                className="mb-3"
                style={{ fontSize: "13px" }}
              >
                <Form.Control
                  placeholder="Enter project title"
                  onChange={(e) => setProjectDetails({ ...projectDetails, title: e.target.value })}
                />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingLang"
                label="Language Used"
                className="mb-3"
                style={{ fontSize: "13px" }}
              >
                <Form.Control
                  placeholder="Enter languages"
                  onChange={(e) => setProjectDetails({ ...projectDetails, language: e.target.value })}
                />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingGithub"
                label="Github Link"
                className="mb-3"
                style={{ fontSize: "13px" }}
              >
                <Form.Control
                  placeholder="Enter Github link"
                  onChange={(e) => setProjectDetails({ ...projectDetails, github: e.target.value })}
                />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingLink"
                label="Project Website"
                className="mb-3"
                style={{ fontSize: "13px" }}
              >
                <Form.Control
                  placeholder="Enter website link"
                  onChange={(e) => setProjectDetails({ ...projectDetails, link: e.target.value })}
                />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingOverview"
                label="Project Overview"
                className="mb-3"
                style={{ fontSize: "13px" }}
              >
                <Form.Control
                  placeholder="Enter project overview"
                  onChange={(e) => setProjectDetails({ ...projectDetails, overview: e.target.value })}
                />
              </FloatingLabel>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={handleAddProject} variant="success">
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Add;
