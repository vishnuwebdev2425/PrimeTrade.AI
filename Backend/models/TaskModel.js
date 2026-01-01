const mongoose=require('mongoose')


const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending",
  },
  user: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: "UserModel",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
},{timeseries:true});
const TaskModel=new mongoose.model("TaskModel",taskSchema);
module.exports=TaskModel;