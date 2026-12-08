const User = require("../models/userModel");
const bcrypt = require('bcryptjs')


 const registerUser = async (req, res) => {
   const { name, email, password } = req.body;

  try{
    const existingUser = await User.findOne({ email });
    if(existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    // TODO: Hash the password before saving to the database for security

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // TODO: Generate JWT token

    const generateToken = function(id){
        return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    }

    // OTP generaration and verification of email
    // WELCOME MAIL
    const newUser = await User.create({ name, email, password: hashedPassword });
    if(newUser){
        const otp = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a 6-digit OTP

        const message = `
        Welcome to my shop! Your OTP for registration is: ${otp}`;

        await sendEmail(email, "Welcome to my shop!", message);

        res.status(201).json({
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        token: generateToken(newUser._id)
     });
    }else{
        res.status(400).json({ message: "Invalid user data" });
    }
    
    
  } catch (error) {
    res.status(400).json({ message: "Unable to register user" });
  }
};