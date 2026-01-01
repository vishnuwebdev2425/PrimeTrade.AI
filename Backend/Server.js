const express=require('express')
const app=express()
const mongoose=require('mongoose')
const cors=require('cors')
const routerProvider=require("./route/Userroute")
const UserDetailsrouter=require("./route/Userdetails")
const Taskrouter=require("./route/Taskrouter")
require("dotenv").config();
app.use(express.json());
app.use(cors());
const InitializeDB=async()=>{
    try{
         await mongoose.connect(process.env.MONGO_URL);
         app.listen(2004,()=>{
            console.log("Database Connected Successfully")
         })

    }catch(err){
        console.log(err.message)
    }
}

InitializeDB()

app.use("/",routerProvider)
app.use("/",UserDetailsrouter)
app.use("/",Taskrouter)