// // import axios from "axios";

// // const commonApi=async(httpMethod,url,reqBody,reqHeader)=>{
// //     const reqConfig={
// //         method:httpMethod,
// //         url,
// //         data:reqBody,
// //         headers:reqHeader?reqHeader:{"content-type":"application/json"}
// //     }

// //     return await axios(reqConfig).then(res=>{
// //         return res
// //     }).catch(er=>{
// //         return er
// //     })
// // }

// // export default commonApi





// import axios from "axios";

// const commonApi = async (httpMethod, url, reqBody = {}, reqHeader = { "Content-Type": "application/json" }) => {
//   const config = {
//     method: httpMethod,
//     url,
//     data: reqBody,
//     headers: reqHeader
//   };

//   try {
//     const response = await axios(config);
//     return response;
//   } catch (error) {
//     return error;
//   }
// };

// export default commonApi;







import axios from "axios";

const commonApi = async (httpMethod, url, reqBody = {}, reqHeader = { "Content-Type": "application/json" }) => {
  const config = {
    method: httpMethod,
    url,
    data: reqBody,
    headers: reqHeader,
  };

  try {
    const response = await axios(config);
    return response; // success
  } catch (error) {
    // If server responded with a status code
    if (error.response) {
      return error.response; // contains status, data, headers
    } else {
      // Network error or other
      return { status: 500, data: "Network or server error" };
    }
  }
};

export default commonApi;
