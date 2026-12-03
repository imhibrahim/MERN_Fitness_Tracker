const User=require("../../models/user");
const bcrypt=require("bcryptjs")
const express=require("express");
const router=express.Router();
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");
const verifyToken = require("../../middleware/auth");

router.post("/user", async (req, res) => {
    try {
        const { name, email, password, profileImage } = req.body;
        // Check user already exists
        const isExits = await User.findOne({ email });
        if (isExits) {
            return res.status(400).json({error: "User already exists in Database"});
        }
        // Create new user
        const newUser = new User({
            name,
            email,
            password: await bcrypt.hash(password, 12),
            profileImage
        });
        // Save user
        const saveUser = await newUser.save();
        res.status(201).json({message: "User Created Successfully",saveUser});
}
    catch (error) {
        console.log(error);

        res.status(500).json({
            Error: error.message
        });
    }
});


router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({message: "User Not Found"});
        }
        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({message: "Invalid Password"});
        }
    const token = jwt.sign(
    {
        id: user._id,
        email: user.email,
        role: user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    }
);

        // Login Successfully
        res.status(200).json({
            message: "Login Successfully",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                profileImage: user.profileImage
            }
        });
    }
    catch (error) {
        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
});



const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

router.post("/forgot",async(req,res)=>{
    try {
        const { email } = req.body;
        // Check User Email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({message: "User not found"});}
        // Generate 6 Digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        // const otp =roundown(100000 +  0.988780     * 900000).tostring();
        // Hash OTP
        const hashedOtp = await bcrypt.hash(otp, 10);
        // Save OTP in Database
        user.resetOtp = hashedOtp;
        // OTP Expiry: 5 Minutes
        user.resetOtpExpiry = Date.now() + 5 * 60 * 1000;
        await user.save();
        // Send OTP Email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Fitness Tracker - Password Reset OTP",
            html: `<h2>Password Reset Request</h2> <p>Your OTP is:</p>
                <h1>${otp}</h1><p>This OTP is valid for 5 minutes.</p>`});
        res.status(200).json({
            message: "OTP sent successfully to your email"
        });

    }
    catch(error){
console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
})


router.post("/verify", async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({message: "User not found"});}
        // Check OTP Expiry
        if (!user.resetOtpExpiry || user.resetOtpExpiry < Date.now()) {
            return res.status(400).json({message: "OTP expired"});}
        // Compare OTP
        const isMatch = await bcrypt.compare(otp,user.resetOtp);
        if (!isMatch) {
            return res.status(400).json({message: "Invalid OTP"});}

            const resetToken = require("crypto").randomBytes(32).toString("hex");
            user.resetToken = await bcrypt.hash(resetToken, 10);
            user.resetTokenExpiry = Date.now() + 5 * 60 * 1000;
        // Clear OTP after successful verification
        user.resetOtp = null;
        user.resetOtpExpiry = null;
        await user.save();
        res.status(200).json({
            message: "OTP Verified Successfully",resetToken: resetToken });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
});




router.post("/password", async (req, res) => {
    try {
        const { email, resetToken, newPassword } = req.body;
        const user = await User.findOne({ email });

        if (!user || !user.resetToken) {
            return res.status(400).json({message: "Invalid reset request"});}
        // Check Token Expiry
        if (user.resetTokenExpiry < Date.now()) {
            return res.status(400).json({message: "Reset token expired"});}
        // Verify Token
        const isMatch = await bcrypt.compare(resetToken,user.resetToken);
 
        if (!isMatch) {
            return res.status(400).json({message: "Invalid reset token"});}

        // Update Password
        user.password = await bcrypt.hash(newPassword, 12);
        // Clear Reset Token
        user.resetToken = null;
        user.resetTokenExpiry = null;
        await user.save();
        res.status(200).json({message: "Password Reset Successfully"});

    } catch (error) {res.status(500).json({message: error.message});}
});


router.get("/profile", verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password -resetOtp -resetToken");

        if (!user) {
            return res.status(404).json({message: "User Not Found"});}
        res.status(200).json({
            message: "Profile Fetch Successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});



router.put("/update-profile", verifyToken, async (req, res) => {
    try {
        const { name, age, gender, height, weight, profileImage } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id, {name,age,gender,height,weight,profileImage},
            {new: true,runValidators: true}).select("-password -resetOtp -resetToken");

        if (!updatedUser) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.status(200).json({
            message: "Profile Updated Successfully",
            user: updatedUser
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});



module.exports = router;
