
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: {type: String, required: true},

    email: {type: String,required: true,unique: true},

    password: {type: String,required: true},

    profileImage: {type: String,default: ""},

    gender: {type: String,enum: ["Male", "Female", "Other"]},

    age: {type: Number},

    height: {type: Number},

    weight: {type: Number},

    role: {type: String,enum: ["user", "admin"],default: "user"},
    resetOtp: {type: String,default: null},

    resetOtpExpiry: {type: Date,default: null},

    resetToken: {type: String,default: null },
    resetTokenExpiry: {type: Date,default: null }

},{ timestamps: true });

module.exports = mongoose.model("User", userSchema);
