const  mongoose = require("mongoose");

const EmployerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  companyName: String,
  email: String,
  jobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }]
});

const employer=mongoose.model("employer",EmployerSchema);
module.exports=employer;