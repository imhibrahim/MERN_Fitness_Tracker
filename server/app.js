require("dotenv").config();
const express=require('express');
const bodyParser = require("body-parser");
const cors=require('cors');
//connection 
const db=require("./db")
const app=express();
app.use(bodyParser.json())
app.use(cors())
// all routes

const User = require("../server/routes/admin/usercreate");
// const { router: User } = require("../server/routes/admin/usercreate");
//all API Route
app.use("/createUser",User) 
app.use("/user",User) 
app.use("/password",User) 
app.use("/otp",User) 
app.use("/reset",User) 
app.use("/user",User) 
app.use("/user",User) 



const port =process.env.PORT;

app.listen(port,()=>{
    console.log(`Server Is Running on Port : localhost:${port}`);
    
})

app.get("/",(req,res)=>{
    res.send("Server Is Running")
});

