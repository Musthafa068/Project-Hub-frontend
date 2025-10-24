import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import projectImg from '../assets/project.png'
import CardItems from '../components/CardItems';
import Card from 'react-bootstrap/Card';
import { Link, useNavigate } from 'react-router-dom';
import { getHomeProject } from '../../Services/allApi';
import { toast, ToastContainer } from 'react-toastify';


function Home() {

  const navigate = useNavigate()

  const [homeProj, setHomeProj] = useState()
  console.log(homeProj)

  useEffect(() => {
    getHomeProjects()
  }, [])

  const getHomeProjects = async () => {
    try {
      const res = await getHomeProject()

      if (res.status == 200) {
        setHomeProj(res.data)
      }

    } catch (err) {
      console.log(err)
    }
  }

  const handleProjects = () => {
    if (sessionStorage.getItem("token")) {
      navigate('/project')
    } else {
      toast.warning("please login")
      navigate('/login');
    }
  }

  return (
    <>
      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          border-radius: 20px;
          padding: 40px;
          margin-top: 100px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 20px;
          animation: fadeInDown 1s ease-in-out;
        }

        .hero-text {
          font-size: 1.1rem;
          color: #555;
          line-height: 1.8;
          margin-bottom: 30px;
          animation: fadeIn 1.5s ease-in-out;
        }

        .hero-btn {
          padding: 12px 35px;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 50px;
          background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
          border: none;
          box-shadow: 0 5px 15px rgba(46, 204, 113, 0.4);
          transition: all 0.3s ease;
          animation: fadeInUp 2s ease-in-out;
        }

        .hero-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(46, 204, 113, 0.6);
        }

        .hero-img {
          animation: float 3s ease-in-out infinite;
          border-radius: 20px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .section-title {
          font-size: 2.8rem;
          font-weight: 700;
          color: #27ae60;
          margin-bottom: 40px;
          position: relative;
          display: inline-block;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 60%;
          height: 4px;
          background: linear-gradient(90deg, transparent, #2ecc71, transparent);
          border-radius: 2px;
        }

        .projects-section {
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          padding: 60px 0;
          margin: 60px 0;
          border-radius: 20px;
        }

        .view-more-btn {
          background: none;
          border: 2px solid #27ae60;
          color: #27ae60;
          padding: 10px 30px;
          border-radius: 50px;
          font-weight: 600;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .view-more-btn:hover {
          background: #27ae60;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(39, 174, 96, 0.3);
        }

        .testimonial-card {
          border: none;
          border-radius: 20px;
          transition: all 0.3s ease;
          background: white;
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          height: 100%;
        }

        .testimonial-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.15);
        }

        .testimonial-img {
          border: 4px solid #2ecc71;
          transition: all 0.3s ease;
        }

        .testimonial-card:hover .testimonial-img {
          transform: scale(1.1);
          border-color: #27ae60;
        }

        .testimonial-section {
          padding: 60px 0;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          border-radius: 20px;
          margin-top: 60px;
        }

        .star-rating {
          font-size: 1.2rem;
        }

        marquee {
          padding: 20px 0;
        }
      `}</style>

      <Container>
        {/* Hero Section */}
        <div className='hero-section'>
          <Row className='align-items-center'>
            <Col lg={6} md={12} sm={12} className='mb-5'>
              <div style={{ textAlign: 'justify' }}>
                <h1 className='hero-title'>Project Hub</h1>
                <p className='hero-text'>
                  Discover amazing projects from talented developers around the world. 
                  Showcase your work, get inspired, and connect with like-minded creators. 
                  Join our community and take your projects to the next level!
                </p>

                {sessionStorage.getItem("token") ?
                  <Link to={'/dashboard'}>
                    <Button className='hero-btn'>Manage Your Projects</Button>
                  </Link>
                  :
                  <Link to={'/login'}>
                    <Button className='hero-btn'>Start to Explore</Button>
                  </Link>
                }
              </div>
            </Col>
            <Col lg={6} md={12} sm={12}>
              <div className='d-flex justify-content-center'>
                <img className='img-fluid hero-img' src={projectImg} alt="Project Fair" />
              </div>
            </Col>
          </Row>
        </div>

        {/* Projects Section */}
        <Row id='project' className='projects-section text-center'>
          <div>
            <h2 className='section-title'>Explore Our Projects</h2>
          </div>
          
          {/* <marquee scrollamount="5"> */}
            <div className='d-flex  p-2 '>
              {homeProj?.length > 0 &&
                homeProj?.map(proj => (
                  <CardItems key={proj.id} proj={proj} />
                ))
              }
            </div>
          {/* </marquee> */}

          <div className='mt-4'>
              <button className='view-more-btn' onClick={handleProjects}>
                View More Projects →
              </button>
          </div>
        </Row>

        {/* Testimonials Section */}
        <Row className='testimonial-section'>
          <div className='text-center mb-5'>
            <h1 className='section-title'>Our Testimonials</h1>
          </div>
          
          <Row className='justify-content-center g-4 px-4'>
            <Col lg={4} md={6} sm={12}>
              <Card className='testimonial-card text-center p-3'>
                <div className='d-flex justify-content-center mt-3'>
                  <Card.Img 
                    className='testimonial-img'
                    style={{ 
                      height: '120px', 
                      width: '120px', 
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }} 
                    variant="top" 
                    src="https://cdn.pixabay.com/photo/2021/02/27/16/25/woman-6055084_1280.jpg" 
                  />
                </div>
                <Card.Body>
                  <Card.Title className='mt-3 fw-bold' style={{ fontSize: '1.3rem' }}>
                    Sarah Johnson
                  </Card.Title>
                  <p className='text-warning star-rating mb-3'>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </p>
                  <Card.Text className='text-muted' style={{ fontSize: '0.95rem' }}>
                    "Project Fair has been instrumental in showcasing my portfolio. 
                    The platform is intuitive and the community is incredibly supportive!"
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4} md={6} sm={12}>
              <Card className='testimonial-card text-center p-3'>
                <div className='d-flex justify-content-center mt-3'>
                  <Card.Img 
                    className='testimonial-img'
                    style={{ 
                      height: '120px', 
                      width: '120px', 
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }} 
                    variant="top" 
                    src="https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg" 
                  />
                </div>
                <Card.Body>
                  <Card.Title className='mt-3 fw-bold' style={{ fontSize: '1.3rem' }}>
                    Michael Chen
                  </Card.Title>
                  <p className='text-warning star-rating mb-3'>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </p>
                  <Card.Text className='text-muted' style={{ fontSize: '0.95rem' }}>
                    "Amazing platform for developers! I've discovered so many innovative 
                    projects and connected with talented individuals. Highly recommended!"
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4} md={6} sm={12}>
              <Card className='testimonial-card text-center p-3'>
                <div className='d-flex justify-content-center mt-3'>
                  <Card.Img 
                    className='testimonial-img'
                    style={{ 
                      height: '120px', 
                      width: '120px', 
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }} 
                    variant="top" 
                    src="https://cdn.pixabay.com/photo/2017/08/01/08/29/woman-2563491_1280.jpg" 
                  />
                </div>
                <Card.Body>
                  <Card.Title className='mt-3 fw-bold' style={{ fontSize: '1.3rem' }}>
                    Emma Rodriguez
                  </Card.Title>
                  <p className='text-warning star-rating mb-3'>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </p>
                  <Card.Text className='text-muted' style={{ fontSize: '0.95rem' }}>
                    "The best platform to manage and showcase projects. Clean interface, 
                    great features, and an inspiring community of creators!"
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Row>
      </Container>
    </>
  )
}

export default Home