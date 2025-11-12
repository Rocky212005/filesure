import User from "../models/User.js";
import Referral from "../models/Referral.js";
import Purchase from "../models/Purchase.js";

export const getDashboard = async (req, res) => {
  const user = await User.findById(req.user.id);

  const referredUsers = await Referral.find({ referrer: user.referralCode });
  const convertedUsers = referredUsers.filter((r) => r.status === "converted");

  res.json({
    referredCount: referredUsers.length,
    convertedCount: convertedUsers.length,
    totalCredits: user.credits,
  });
};
