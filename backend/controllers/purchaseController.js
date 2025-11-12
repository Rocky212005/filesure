import Purchase from "../models/Purchase.js";
import Referral from "../models/Referral.js";
import User from "../models/User.js";

export const makePurchase = async (req, res) => {
  try {
    const { userId, amount } = req.body;

    const existing = await Purchase.findOne({ userId });
    const user = await User.findById(userId);

    // first-time purchase => referral credit logic
    if (!existing && user.referredBy) {
      const referrer = await User.findOne({ referralCode: user.referredBy });
      if (referrer) {
        referrer.credits += 2;
        user.credits += 2;
        await referrer.save();
        await user.save();
        await Referral.updateOne(
          { referred: user.referralCode },
          { status: "converted" }
        );
      }
    }

    const purchase = new Purchase({ userId, amount });
    await purchase.save();

    res.json({ message: "Purchase successful", purchase });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
