const express=require('express')
const UserDetailsrouter=express.Router()
const UserAuth=require("../utils/Auth")
const UserModel = require('../models/UserModel')
UserDetailsrouter.get("/getuserdetails",UserAuth,async(req,res)=>{
    try{
        const {_id}=req.user
        const Userdetails = await UserModel.findById(_id).select("-Password");
        return res.status(200).send(Userdetails)

    }catch(err){
        return res.status(500).json({message:err.message})
    }
})

module.exports=UserDetailsrouter;