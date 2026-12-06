
const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({

    user: {type: mongoose.Schema.Types.ObjectId,ref: "User",required: true},

    title: {type: String,required: true},

    description: {type: String},

    exercises: [{
            exercise: {
            type: mongoose.Schema.Types.ObjectId,ref: "Exercise",required: true},
            sets: {type: Number,default: 1},
            reps: {type: Number,default: 0},
            duration: {type: Number,default: 0},
            weight: {type: Number,default: 0}
        }],

    workoutDate: {type: Date,default: Date.now},

    status: { type: String,enum: ["Planned", "Completed", "Cancelled"],default: "Planned"},

    notes: {type: String}

}, { timestamps: true });

module.exports = mongoose.model("Workout", workoutSchema);
