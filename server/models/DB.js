const mongoose=require("mongoose");
const connectionDB=()=>{
  mongoose.connect(process.env.MONGO_URL)
  .then(()=>
    console.log("The db connected")
  ).catch(()=>
    console.log("Something error in db connection")
  )
}

module.exports=connectionDB;