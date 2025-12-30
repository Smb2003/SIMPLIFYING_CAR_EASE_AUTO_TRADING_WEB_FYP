require("dotenv").config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const app = express();
const {router} = require("./route/user.routes.js");
const ErrorHandler = require("./middlewares/ErrorHandler.middleware.js");
const { createHTTPServer } = require("./socket/http-server.js");

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

const allowedOrigins = ["http://localhost:5173"]
app.use(cors({
    origin: function(origin,callback){
        if(!origin || allowedOrigins.includes(origin)){
            callback(null,true);
        }else{
            throw new Error("Error occured in CORS.")
        }
    },
    credentials:true,
    }))
app.use(cookieParser());
app.use("/api/v1/users",router);
app.use(ErrorHandler);
createHTTPServer(app);
module.exports = {app};