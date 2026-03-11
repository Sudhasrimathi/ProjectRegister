import React, { useState } from "react";
import axios from "axios";
import "./Form.css";

function Register() {

  // Separate useState for each field  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

   const handleSubmit = async (e)=>{
       e.preventDefault();   
      
       try{
          
          const res = await axios.post("http://localhost:4000/api/auth/register",
           { name, email, password }
          )
       
          alert(res.data.message);
          setName("");
         setEmail("");
         setPassword("");

       }catch(err){
          alert(err.response?.data?.message || err.message || "Something went wrong");
       }
   };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;

// import React, { useState } from "react";
// import axios from "axios";
// import "./Form.css";

// function Register() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/auth/register",
//         formData
//       );
//       alert(res.data.message);
//     } catch (err) {
//       alert(err.response.data.message);
//     }
//   };

//   return (
//     <div className="form-container">
//       <form onSubmit={handleSubmit}>
//         <h2>Register</h2>
//         <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
//         <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
//         <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// }

// export default Register;



// import React, { useState } from "react";
// import axios from "axios";
// import "./Form.css";

// function Register() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // const res = await axios.post(
//       //   "http://localhost:4000/api/auth/register",
//       //   formData
//       // );
//       const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, formData);
//       alert(res.data.message);
//     } catch (err) {
//       // Safer error handling
//       const message =
//         err?.response?.data?.message || "Something went wrong. Please try again.";
//       alert(message);
//       console.error("Register error:", err); // optional, helps debug
//     }
//   };

//   return (
//     <div className="form-container">
//       <form onSubmit={handleSubmit}>
//         <h2>Register</h2>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// }

// export default Register;