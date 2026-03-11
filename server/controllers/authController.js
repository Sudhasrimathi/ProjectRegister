
const User = require('../models/User');


exports.register = async (req, res) => {


  try {
    
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "user alreay exists" })
    }
   console.log("Request Body:", req.body);
    const user = await User.create({
      name,
      email,
      password
    });
    console.log("Created User:", user);

    res.status(201).json({ message: "User Registered Successfully", user })


  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

