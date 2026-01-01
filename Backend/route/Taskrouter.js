const express=require('express')
const UserAuth = require('../utils/Auth');
const TaskModel = require('../models/TaskModel');
const Taskrouter=express.Router()

Taskrouter.post("/addtask",UserAuth,async(req,res)=>{
    try{
        const{_id}=req.user;
        const {title,description}=req.body
        const TaskAdded= new TaskModel({
            title:title,
            description:description,
            status:"pending",
            user:_id
        })

        await TaskAdded.save()
        return res.status(200).json({message:"Task Added Successfully"})

    }catch(err){
        return res.status(400).json({message:err.message})
    }
})

Taskrouter.get("/getalltask",UserAuth,async(req,res)=>{
    try{
        const {_id}=req.user;
        if(!_id){
            return res.status(400).json({message:"User Crendentials is Missing"})
        }
        const responsedata=await TaskModel.find({user:_id})
        return res.status(200).send(responsedata)
        

    }catch(err){
        return res.status(400).json({message:err.message})
    }
})

Taskrouter.get("/getpendingtask",UserAuth,async(req,res)=>{
    try{
        const{_id}=req.user
        if(!_id){
            return res
              .status(400)
              .json({ message: "User Crendentials is Missing" });
        }
        const responsedata=await TaskModel.find({user:_id,status:"pending"})
        return res.status(200).send(responsedata)
    }catch(err){
        return res.status(400).json({message:err.message})
    }
})
Taskrouter.get("/getcompletedtask", UserAuth, async (req, res) => {
  try {
    const { _id } = req.user;
    if (!_id) {
      return res.status(400).json({ message: "User Crendentials is Missing" });
    }
    const responsedata = await TaskModel.find({ user: _id, status: "completed" });
    return res.status(200).send(responsedata);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

Taskrouter.delete("/deletetask/:taskid",UserAuth,async(req,res)=>{
    try{
        const {_id}=req.user;
        const taskid=req.params.taskid
        if(!_id){
            return res.status(400).json({message:"Task Not Deletd !Something Went Wrong"})
        }
        const responsedata=await TaskModel.findOneAndDelete({user:_id ,_id:taskid})
        return res.status(200).send("Task Deleted Successfully")

    }catch(err){
        return res.status(400).json({message:err.message})
    }
});


Taskrouter.put("/updatetask/:taskid",UserAuth,async(req,res)=>{
    try{
        const {_id}=req.user
        const taskid=req.params.taskid
        if(!_id){
            return res.status(404).send("Mismatch User Crendentials")
        }
        const response=await TaskModel.findOneAndUpdate({
            user:_id,
            _id:taskid
        },{
            status:"completed"
        },{new:true})
        return res.status(200).send("Task Completed Successfully")

    }catch(err){
        return res.status(400).json({message:err.message})
    }
});

module.exports=Taskrouter;