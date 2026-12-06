
const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({

    user: {type: mongoose.Schema.Types.ObjectId,ref: "User",required: true},

    title: {type: String,required: true},

    description: {type: String},

    goalType: {type: String,enum: ["Weight", "Workout", "Calories", "Steps", "Other"],required: true},

    targetValue: {type: Number,required: true},

    currentValue: {type: Number,default: 0},

    unit: {type: String,required: true},

    startDate: {type: Date,default: Date.now},

    targetDate: {type: Date,required: true},

    status: {type: String, enum: ["Active", "Completed", "Paused"],default: "Active"}

}, { timestamps: true });

module.exports = mongoose.model("Goal", goalSchema);
