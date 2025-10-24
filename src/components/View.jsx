import React, { useContext, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Add from "./Add";
import Edit from "./Edit";
import { getUserProject, deleteProjectApi } from "../../Services/allApi";
import { toast } from "react-toastify";
import { addResponseContext } from "../contexts/ContextApi";

function View() {
  const { addResponse, setAddResponse } = useContext(addResponseContext);
  const [userProject, setUserProject] = useState([]);

  useEffect(() => {
    fetchUserProjects();
  }, [addResponse]);

  const fetchUserProjects = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    const reqHeader = {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    };

    try {
      const result = await getUserProject(reqHeader);
      if (result.status === 200) {
        setUserProject(result.data);
      } else {
        toast.error(result.response?.data || "Failed to fetch projects");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleProjectUpdate = (updatedProject) => {
    setUserProject((prev) =>
      prev.map((p) => (p._id === updatedProject._id ? updatedProject : p))
    );
  };

  const handleProjectAdd = (newProject) => {
    setUserProject((prev) => [newProject, ...prev]);
  };

const handleProjectDelete = async (pid) => {
  const token = sessionStorage.getItem("token");
  if (!token) return;

  const reqHeader = { Authorization: `Bearer ${token}` };

  if (!window.confirm("Are you sure you want to delete this project?")) return;

  try {
    const result = await deleteProjectApi(pid, reqHeader);

    if (result.status === 200) {
      setUserProject(prev => prev.filter(p => p._id !== pid));
      toast.success("Project deleted successfully");
    } else {
      toast.error(result.data || "Failed to delete project");
    }
  } catch (err) {
    console.error(err);
    toast.error("Server error while deleting project");
  }
};


  return (
    <div>
      <Row className="d-flex justify-content-between align-items-between">
        <div className="d-flex justify-content-between align-items-center mt-3 w-100 m-2 p-2">
          <h4>All Projects</h4>
          <div className="me-5">
            <Add onAdd={handleProjectAdd} />
          </div>
        </div>

        {userProject?.length > 0 &&
          userProject.map((proj) => (
            <div
              key={proj._id}
              className="d-flex w-100 justify-content-between border p-2 mb-2"
            >
              <div>
                <h5>{proj?.title}</h5>
              </div>
              <div className="d-flex w-50 justify-content-between align-items-center">
                <Edit proj={proj} onUpdate={handleProjectUpdate} />
                <a href={proj?.github} target="_blank" rel="noreferrer">
                  <i className="fa-brands fa-github"></i>
                </a>
                <div
                  className="mt-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleProjectDelete(proj._id)}
                >
                  <i className="fa-solid fa-trash text-danger"></i>
                </div>
              </div>
            </div>
          ))}
      </Row>
    </div>
  );
}

export default View;
