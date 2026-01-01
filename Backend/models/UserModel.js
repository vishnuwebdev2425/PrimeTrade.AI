const mongoose=require('mongoose')
const UserSchema = new mongoose.Schema(
  {
    Name:{
      type:String,
      required:true,
      maxLength:10,
      minLength:2

    },
    Number: {
      type: Number,
      required: [true, "Phone number is required"],
      unique: true,
      min: [1000000000, "Phone number must be at least 10 digits"],
      max: [999999999999, "Phone number cannot exceed 12 digits"],
    },

    Email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
    },

    Password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      maxlength: [260, "Password is too long"],
    },
  },
  { timestamps: true }
);

const UserModel=new mongoose.model("UserModel",UserSchema)
module.exports=UserModel;