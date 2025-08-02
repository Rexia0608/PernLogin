import UserCheckIfExist from "../models/UserCheckIfExist.js";
import jwtGenerator from "../utils/jwtGenerator.js";
import bcrypt from "bcrypt";

const UserLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const users = await UserCheckIfExist({ email });
    const user = users[0];

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Compare password
    const validPassword = await bcrypt.compare(password, user.user_password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate token
    const token = jwtGenerator(user.user_id);
    return res.status(200).json({ token });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export default UserLoginController;
