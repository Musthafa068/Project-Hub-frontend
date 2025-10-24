import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import avatar from '../assets/avatar.png'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import SERVER_URL from '../../Services/ServerUrl';
import { toast } from 'react-toastify';

function Profile() {
    const [userDetails,setUserDetails]=useState({username:"",email:"",password:"",github:"",linkedin:"",profile:""})
    const [existingImg,setExistingImg]=useState("")
    const [open, setOpen] = useState(false);
    const [preview,setPreview]=useState("")


    useEffect(() => {
      if(userDetails.profile){
        setPreview(URL.createObjectURL(userDetails.profile))
      }
      else{
        setPreview("")
      }
    }, [userDetails.profile])

    const handleUpdate=async ()=>{
        const {username,email,password,github,linkedin,profile}=userDetails
        if(github && linkedin){
            // api call
            const reqBody=new FormData() 
            reqBody.append("username",username)
            reqBody.append("email",email)
            reqBody.append("password",password)
            reqBody.append("github",github)
            reqBody.append("linkedin",linkedin)
            preview? reqBody.append("profile",profile):reqBody.append("profile",existingImg)

            const token = sessionStorage.getItem("token")
            if(token){
                const reqHeader={
                    "Content-Type":preview? "multipart/form-data":"application/json",
                    "Authorization":`Beror ${token}`
            }
            try{
                const result=await editProfileApi(reqBody,reqHeader)
                console.log(result);
                if(result.status==200){
                    setOpen(!open)
                    sessionStorage.setItem("user",JSON.stringify(result.data))
                }
                
            }
            catch(err){
                console.log(err);
                
            }
        }
        }
        else{
            toast.warning("please fill the entire filed")
        }
    }
    

    return (
        <>
            
            <div className='border m-2 p-3'>
                <div className='d-flex justify-content-between'>
                    <h3>Profile</h3>
                    <div className='mt-1'>
                        <Button variant="" size="sm" onClick={() => setOpen(!open)}>
                            <i class="fa-solid fa-chevron-down"></i>
                        </Button>

                    </div>
                </div>
                <Collapse in={open}>
                    <div id="example-collapse-text">
                        <div className='d-flex flex-column justify-content-center align-items-center'>
                            
                            <label>
                                <input type="file" style={{display:"none"}} onChange={(e)=>setUserDetails({...userDetails,Profile:e.target.files[0]})} />
                                {
                                    existingImg==""?
                                    <div style={{ height: '80%', width: '80%' }} className='text-center'>

                                <img className='img-fluid' src={preview?preview:avatar} alt="" />
                            </div>
                            :
                            <img className='img-fluid' src={preview?preview:`${SERVER_URL}/uploads/${existingImg}`} />
                            }
                            </label>

                            
                            <div>
                                <FloatingLabel
                                    controlId="floatingTextarea"
                                    label="GitHub Url"
                                    className="mb-3"
                                    style={{ fontSize: '13px' }}
                                >
                                    <Form.Control placeholder="Leave a comment here" />
                                </FloatingLabel>
                            </div>
                            <div>
                            <FloatingLabel
                                    controlId="floatingTextarea"
                                    label="LikedIn Url"
                                    className="mb-3"
                                    style={{ fontSize: '13px' }}
                                >
                                    <Form.Control placeholder="Leave a comment here" />
                                </FloatingLabel>
                            </div>
                            <div>
                            <Button onClick={handleUpdate} variant="warning">Update Profile</Button>
                            </div>
                        </div>
                    </div>
                </Collapse>

            </div>
        </>
    )
}

export default Profile