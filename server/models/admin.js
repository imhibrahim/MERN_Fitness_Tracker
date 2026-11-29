const mongoose=require("mongoose")

const adminschema=new mongoose.Schema({
    admin_name:{
        type:String,
        required:true
    },
    admin_mail:{
 type:String,
        required:true
    },
admin_password:{
     type:String,
        required:true
}
})

module.exports=mongoose.model("All_Admin",adminschema)