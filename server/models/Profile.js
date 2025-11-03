const mongoose=require("mongoose")
const profileSchema= new mongoose.Schema({
    userId:{type:mongoose.Schema.ObjectId,ref:"user"},
    image_url:{type:String},
    firstname:{type:String,required:true},
    lastname:{type:String},
    email:{type:String,unique:true},
    bio:{type:String},
    address:{type:String},
    phone:{type:String},
    postalcode:{type:String},
    education:{type:String},
    jobrole:{type:String},
    companyinterested:{type:String},
    skills:{type:String},
    applications: [{ type: mongoose.Schema.Types.ObjectId, ref: "Application" }],
})
const Seeker=mongoose.model("seeker",profileSchema);
module.exports=Seeker;