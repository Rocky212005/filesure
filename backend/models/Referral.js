import mongoose from "mongoose";

const referralSchema = new mongoose.Schema({
    referrer:String,
    referrerd:String,
    status:{type:String,default:"pending"},
});

const Referral=mongoose.model("Referral",referralSchema);
export default Referral;