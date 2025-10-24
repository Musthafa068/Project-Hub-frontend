import React, { useEffect, useState } from 'react'
import { getAllProject } from '../../Services/allApi';
import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import CardItems from '../components/CardItems';



function Project() {

  const [allProject, setAllProject] = useState()
  console.log(allProject)

  useEffect(() => {
    getAllProjects()
  }, [])




  const getAllProjects = async () => {

    const token = sessionStorage.getItem("token")

    if (token) {
      const reqHeader = {
        "Content-Type": "multipart/form-data",
        "Authorization": `Beror ${token}`
      }


      try {

        const result = await getAllProject(reqHeader)
        console.log(result);

        if (result.status == 200) {
          setAllProject(result.data)
        } else {
          toast.error(result.response.data)
        }


      } catch (err) {
        console.log(err)
      }
    }
  }

  return (
    <>
      <div className='m-2 p-2'>
      <div className='d-flex justify-content-center'>
                    <h3>All Projects</h3>
                </div>

        <div>
    
         <Row className='m-2 p-2 justify-content-center'>
  {allProject?.length > 0 ? (
    allProject.map((proj) => (
      <Col key={proj._id} lg={3} md={4} sm={6} className="mb-4">
        <CardItems proj={proj} />
      </Col>
    ))
  ) : (
    <p className="text-center w-100">No projects found</p>
  )}
</Row>

        </div>

      </div>
    </>
  )
}

export default Project