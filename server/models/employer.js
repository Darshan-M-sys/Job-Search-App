const mongoose=require("mongoose");
const EmployerSchema= new mongoose.Schema({
  userId:{
    type:mongoose.Schema.ObjectId,ref:"user"
  },
  image_url:{type:String},
  company_name:{type:String},
  company_mission:{type:String},
  address:{type:String},
  level:{type:String},
  company_type:{type:String},
  past_workers:{type:String},
  bio:{type:String},
  awards:{type:String},
  work_location:{type:String},
  branch:{type:String},
  jobs:[{type:mongoose.Schema.ObjectId,ref:"Job"}]
})
const Employer=mongoose.model("Employer",EmployerSchema)
module.exports=Employer;