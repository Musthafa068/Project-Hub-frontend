import React, { useEffect, useState } from "react";
import { Col, Row, Button, Modal } from "react-bootstrap";
import SERVER_URL from "../../Services/ServerUrl";
import { toast } from "react-toastify";
import { editProjectApi } from "../../Services/allApi";

function Edit({ proj, onUpdate }) {
  const [projectDetails, setProjectDetails] = useState({
    id: proj?._id,
    title: proj?.title || "",
    language: proj?.language || "",
    github: proj?.github || "",
    link: proj?.link || "",
    overview: proj?.overview || "",
    prjctImg: null,
  });

  const [preview, setPreview] = useState("");
  const [isValidFile, setIsValidFile] = useState(false);
  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
    setProjectDetails({
      id: proj?._id,
      title: proj?.title || "",
      language: proj?.language || "",
      github: proj?.github || "",
      link: proj?.link || "",
      overview: proj?.overview || "",
      prjctImg: null,
    });
    setPreview("");
    setIsValidFile(false);
  };

  const handleShow = () => setShow(true);

  // validate image
  useEffect(() => {
    if (
      projectDetails.prjctImg &&
      ["image/png", "image/jpg", "image/jpeg"].includes(projectDetails.prjctImg.type)
    ) {
      setIsValidFile(true);
      setPreview(URL.createObjectURL(projectDetails.prjctImg));
    } else if (projectDetails.prjctImg) {
      setIsValidFile(false);
      setProjectDetails({ ...projectDetails, prjctImg: null });
      setPreview("");
    }
  }, [projectDetails.prjctImg]);

  const handleUpdate = async () => {
    const { id, title, language, github, link, overview, prjctImg } = projectDetails;

    if (!title || !language || !github || !link || !overview) {
      toast.warning("Please fill all fields!");
      return;
    }

    const reqBody = new FormData();
    reqBody.append("title", title);
    reqBody.append("language", language);
    reqBody.append("github", github);
    reqBody.append("link", link);
    reqBody.append("overview", overview);
    if (prjctImg) {
      reqBody.append("prjctImg", prjctImg);
    } else {
      reqBody.append("prjctImg", proj?.prjctImg);
    }

    const token = sessionStorage.getItem("token");
    if (!token) {
      toast.warning("You must be logged in!");
      return;
    }

    const reqHeader = {
      "Content-Type": prjctImg ? "multipart/form-data" : "application/json",
      "Authorization": `Bearer ${token}`,
    };

    try {
      const result = await editProjectApi(id, reqBody, reqHeader);
      if (result.status === 200) {
        toast.success("Project updated successfully!");
        handleClose();

        // update parent immediately
        if (onUpdate) onUpdate(result.data);
      } else {
        toast.error(result.response?.data || "Something went wrong");
      }
    } catch (err) {
      console.log(err);
      toast.error("Server error. Try again later.");
    }
  };

  return (
    <>
      <Button onClick={handleShow} variant="outline-dark">
        <i className="fa-regular fa-pen-to-square"></i>
      </Button>

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Project Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col lg={5}>
              <label>
                <input
                  type="file"
                  style={{ display: "none" }}
                  onChange={(e) =>
                    setProjectDetails({ ...projectDetails, prjctImg: e.target.files[0] })
                  }
                />
                <img
                  style={{ height: "320px", width: "20rem" }}
                  src={preview || `${SERVER_URL}/uploads/${proj?.prjctImg}`}
                  alt=""
                />
              </label>
              {!isValidFile && projectDetails.prjctImg && (
                <div className="text-danger text-center" style={{ fontSize: "14px" }}>
                  **Upload only jpg, jpeg, or png**
                </div>
              )}
            </Col>

            <Col lg={7} className="p-2">
              <input
                className="mb-3 form-control"
                placeholder="Project Title"
                type="text"
                style={{ fontSize: "13px" }}
                value={projectDetails.title}
                onChange={(e) => setProjectDetails({ ...projectDetails, title: e.target.value })}
              />

              <input
                className="mb-3 form-control"
                placeholder="Project Language"
                type="text"
                style={{ fontSize: "13px" }}
                value={projectDetails.language}
                onChange={(e) => setProjectDetails({ ...projectDetails, language: e.target.value })}
              />

              <input
                className="mb-3 form-control"
                placeholder="Github Link"
                type="text"
                style={{ fontSize: "13px" }}
                value={projectDetails.github}
                onChange={(e) => setProjectDetails({ ...projectDetails, github: e.target.value })}
              />

              <input
                className="mb-3 form-control"
                placeholder="Website Link"
                type="text"
                style={{ fontSize: "13px" }}
                value={projectDetails.link}
                onChange={(e) => setProjectDetails({ ...projectDetails, link: e.target.value })}
              />

              <input
                className="mb-3 form-control"
                placeholder="Project Overview"
                type="text"
                style={{ fontSize: "13px" }}
                value={projectDetails.overview}
                onChange={(e) => setProjectDetails({ ...projectDetails, overview: e.target.value })}
              />
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button onClick={handleUpdate} variant="success">
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Edit;
