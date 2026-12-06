
const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({

    user: {type: mongoose.Schema.Types.ObjectId,ref: "User",required: true},

    mealName: {type: String,required: true},

    mealType: {type: String,enum: ["Breakfast", "Lunch", "Dinner", "Snack"],required: true},

    foodItems: [{
            name: {type: String,required: true},
            quantity: {type: Number,default: 1},
            calories: {type: Number,default: 0},
            protein: {type: Number,default: 0},
            carbs: {type: Number,default: 0},
            fat: {type: Number,default: 0}
        }],

    totalCalories: {type: Number,default: 0},

    mealDate: {type: Date,default: Date.now},

    notes: {type: String}

}, { timestamps: true });

module.exports = mongoose.model("Meal", mealSchema);
