import User from "../models/User.js";


export const register = async (req, res) => {
  try {
    const { name, email, password, referralCode } = req.body;

    // 1️⃣  Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" });
    }

    // 2️⃣  Handle referral logic
    let referredBy = null;
    if (referralCode) {
      const refUser = await User.findOne({ referralCode });
      if (refUser) referredBy = refUser.referralCode;
    }

    // 3️⃣  Generate a unique referral code for this new user
    const newReferralCode = email.split("@")[0] + Math.floor(Math.random() * 10000);

    // 4️⃣  Create user
    const user = new User({
      name,
      email,
      password,
      referredBy,
      referralCode: newReferralCode,
    });

    await user.save();

    // 5️⃣  Generate token
    const token = user.generateToken(); // ✅ make sure User.js uses `methods.generateToken`

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        credits: user.credits,
        referralCode: user.referralCode,
      },
    });
  } catch (err) {
    console.error("Register Error:", err);

    // 6️⃣ Handle duplicate key error cleanly
    if (err.code === 11000) {
      return res.status(400).json({ error: "Email already exists" });
    }

    res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    res.json({ token: user.generateToken(), user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};