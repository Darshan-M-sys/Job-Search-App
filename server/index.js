const express = require("express");
const app = express();
const cors = require("cors");
const partnerApiRoute = require("./routes/PartnerApi");
const connectionDB = require("./models/DB");
const session=require("express-session")
const MongoStore=require("connect-mongo");
const authRoute = require("./routes/auth");
const seekerP = require("./routes/SeekerPRoute");
const employerRoute = require("./routes/EmployerRoute");
const JobRoute = require("./routes/JobRoute");
const appRoute = require("./routes/application");

const userRemoveApp = require("./routes/UserRemoveapp");
const employerRemoveJob = require("./routes/EmployerRemoveJob");
const seekerAppView = require("./routes/SeekerAppView");
const employerApp = require("./routes/employergetApplcants");
const joblist = require("./routes/joblist");
require("dotenv").config()
app.use(express.json());

connectionDB();

app.use(express.json());


app.use(cors({
  origin: "http://localhost:3000",
  credentials: true 
}));


app.use(session({
  secret: process.env.SESSION_SECRET || "super-secret",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URL,
    ttl: 60 * 60*60
  }),
  cookie: {
    httpOnly: true,
    secure: false, 
    maxAge: 1000 * 60 * 60*24,
    sameSite: "lax" 
  }
}));
app.use("/",partnerApiRoute);
app.use("/user",authRoute);
app.use("/user",seekerP);
app.use("/user",employerRoute);
app.use("/job",JobRoute)
app.use("/api/",appRoute)
app.use("/",employerApp)
app.use("/app",userRemoveApp)
app.use("/",employerRemoveJob)
app.use("/",seekerAppView)
app.use("/",joblist)

app.listen(process.env.PORT, () => {
  console.log("Server running at http://localhost:5000");
});
