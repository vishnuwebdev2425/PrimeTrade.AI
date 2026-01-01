const express=require('express')
const routerProvider=express.Router();
const UserModel=require("../models/UserModel")
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

routerProvider.post("/register",async(req,res)=>{
    try{
        const {number,email,password,name}=req.body
        const allowedparameters=["name","number","email","password"]
        const checking_request=Object.keys(req.body).every(k=>
            allowedparameters.includes(k)
        )
        if(!checking_request){
            return res.status(400).send("Mismatched Parameters")
        }
        const checkingUser=await UserModel.findOne({Number:number})
        if(checkingUser){
            return res.status(400).json({message:"The Number already Registered"})

        }
        const hashedPassword=await bcrypt.hash(password,10)
        const finalresult=await new UserModel({
            Name:name,
            Number:number,
            Email:email,
            Password:hashedPassword
        })
        await finalresult.save()
        return res.status(200).json({message:"Everything went Good"})
    }catch(err){
        return res.status(400).json({message:err.message})
    }
})
routerProvider.post("/signin",async(req,res)=>{
    try{
        const {number,password}=req.body
        const allowed_Keys=["number","password"]
        const checkingQuery=Object.keys(req.body).every((k)=> 
            allowed_Keys.includes(k)
        
        )
        if(!checkingQuery){
            return res.status(400).json({message:"Something Went Wrong"})
        }
        const Checking_user=await UserModel.findOne({Number:number})
        if(!Checking_user){
            return res.status(400).json({message:"User Crendentials is not avalilable"})
        }
        const verifyingPassword=await bcrypt.compare(password,Checking_user.Password)
        if(!verifyingPassword){
            return res.status(404).json({message:"Password Mismatches"})
        }
        const payload = {
          _id: Checking_user._id,
          Number: number,
        };
        const jwtToken = jwt.sign(payload, process.env.JWT_SECRET, {
          expiresIn: "1D",
        });
        if(jwtToken){
            return res.status(200).send({jwtToken})
            
        }


    }catch(err){
        return res.status(400).json({message:err.message})
    }
})

module.exports=routerProvider;