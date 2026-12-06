
const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema({

    name: {type: String, required: true},

    description: { type: String},

    category: {type: String, enum: ["Cardio", "Strength", "Flexibility"],required: true},

    muscleGroup: {type: String, required: true},

    difficulty: {type: String,enum: ["Beginner", "Intermediate", "Advanced"],default: "Beginner"},

    equipment: {type: String, default: "None"},

    instructions: {type: String},

    image: {type: String,default: ""}

}, { timestamps: true });

module.exports = mongoose.model("Exercise", exerciseSchema);
