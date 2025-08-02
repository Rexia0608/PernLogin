import UserRegisterModel from "../models/UserRegisterModel.js";
import UserCheckIfExist from "../models/UserCheckIfExist.js";
import jwtGenerator from "../utils/jwtGenerator.js";
import bcrypt from "bcrypt";

const UserRegesterController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newData = {
      name: name,
      email: email,
      password: password,
      hashPass: "",
      token: "",
    };
    const newuser = await UserCheckIfExist(newData);
    if (newuser.length > 0) {
      return res.status(401).json("user already exisit");
    } else {
      newData.hashPass = await bcrypt.hash(newData.password, 10);
      let result = await UserRegisterModel(newData);
      const token = jwtGenerator(result.user_id);
      res.json({ token });
    }
  } catch (error) {
    console.log(error);
  }
};

export default UserRegesterController;
