import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import SERVER_URL from "../../Services/ServerUrl";
import { getSingleProjectApi } from "../../Services/allApi";

function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      const result = await getSingleProjectApi(id);
      if (result.status === 200) {
        setProject(result.data);
      } else {
        console.error(result.response?.data || "Failed to fetch project");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!project) return <p>Project not found</p>;

  return (
    <Container className="mt-4">
      <Card className="shadow p-3">
        <Row>
          <Col md={6}>
            <img
              src={`${SERVER_URL}/uploads/${project.prjctImg}`}
              alt={project.title}
              className="img-fluid"
              style={{ width: "100%", maxHeight: "400px", objectFit: "cover" }}
            />
          </Col>
          <Col md={6}>
            <h2>{project.title}</h2>
            <p>
              <strong>Language:</strong> <span className="text-danger">{project.language}</span>
            </p>
            <p>
              <strong>Overview:</strong> {project.overview}
            </p>
            <p>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark me-2"
                >
                  GitHub
                </a>
              )}
              </p>
              <p>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Link
                </a>
              )}
            </p>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}

export default ProjectDetails;
