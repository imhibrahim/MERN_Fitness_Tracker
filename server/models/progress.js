
const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({

    user: {type: mongoose.Schema.Types.ObjectId,ref: "User",required: true},

    weight: {type: Number},

    bodyFat: {type: Number},

    steps: {type: Number,default: 0},

    caloriesBurned: {type: Number,default: 0},

    notes: {type: String},

    recordedAt: {type: Date,default: Date.now}

}, { timestamps: true });

module.exports = mongoose.model("Progress", progressSchema);
