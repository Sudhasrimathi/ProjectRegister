const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB  = require('./config/db.js');


const app = express();

dotenv.config();
connectDB();


// app.use(cors({
//   origin: "http://localhost:5173", // your Vite frontend
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
  res.json({message:"Working"})
})
//Register API
app.use('/api/auth', require("./routes/authRoutes.js"));



const PORT = process.env.PORT || 4000 


console.log(PORT)

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});



 