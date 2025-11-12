import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema=new mongoose.Schema({
    name:String,
    email:{type:String,unique:true},
    password:String,
    referralCode:String,
    referredBy:String,
    credits:{type:Number,default:0},
});

userSchema.pre("save",async function(next) {
    if(!this.isModified("password")) return next();
    const salt=await bcrypt.genSalt(10);
    this.password=await bcrypt.hash(this.password,salt);
    next();
    
});

userSchema.methods.matchPassword=async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword,this.password); 
}

userSchema.methods.generateToken=function(){
    return  jwt.sign({id:this._id}, process.env.JWT_SECERT,{expiresIn:"7d"});
}
const User = mongoose.model("User", userSchema);
export default User;