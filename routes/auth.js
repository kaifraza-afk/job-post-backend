const express = require("express")
const router = express.Router()
const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const JWT_SECRET = "jobboardsecret123"

// register route
router.post("/register", async function(req, res) {
    const { username, email, password } = req.body;

    // 1. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 2. Create a new user
    const user = new User({
        username,
        email,
        password: hashedPassword
    });

    // 3. Save the user
    await user.save();

    // 4. Send response
    res.json({ message: "User registered successfully" });
});
// login route
router.post("/login", async function(req, res){
    const {email, password} = req.body
    
    // 1. user dhundho
    const user = await User.findOne({email})
    if(!user) return res.json({message: "User not found"})
    
    // 2. password verify karo
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch) return res.json({message: "Wrong password"})
    
    // 3. token banao
    const token = jwt.sign(
        {userId: user._id}, 
        JWT_SECRET, 
        {expiresIn: "1d"}
    )
    
    // 4. token bhejo
    res.json({token})
})

module.exports = router