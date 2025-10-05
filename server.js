const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const ratelimit = require("express-rate-limit");

const app = express();
dotenv.config();

app.use(helmet());
app.use(cors());
app.use(
    ratelimit({
    windowsMs : 15* 60* 1000,
    max : 5,
    message : "too many request from this IP, please try again after 15 minutes",

 })
);

app.get("/",(req,res)=>{
    res.send("hello from the server");
});

app.listen (process.env.port,()=>{
    console.log(`server is running on port ${process.env.port}`);
});
