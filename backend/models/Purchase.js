import mongoose from "mongoose";

const purchaseSchema=new mongoose.Schema({
    userId:String,
    amount:Number,
    createdAt:{type:Date,default:Date.now}
});

const Purchase=mongoose.model("Purchase",purchaseSchema);

export default Purchase;