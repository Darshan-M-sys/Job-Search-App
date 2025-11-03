const mongoose=require("mongoose")

const JobSchema= new mongoose.Schema({
  image_url:{type:String},
company_name:{type:String},
job_title:{type:String},
job_description:{type:String},
job_experts:{type:String},
max_salary:{type:String},
min_salary:{type:String},
work_time:{type:String},
postedAt: { type: Date, default: Date.now } ,
job_vacancy:{type:String},
work_location:{type:String},
skills_required:{type:String},
employerId:{type:mongoose.Schema.ObjectId,ref:"Employer"}
})

const Job=mongoose.model("Job",JobSchema);
module.exports=Job;