import Referral from "../models/Referral.js";
import User from "../models/User.js";

export const getReferralLink = async (req, res) => {
  const user = await User.findById(req.user.id);
  const link = `http://localhost:4000/register?r=${user.referralCode}`;
  res.json({ referralLink: link });
};
