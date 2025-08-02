import express from "express";
import validationInfo from "../middlewares/validationInfo.js";
import UserRegisterController from "../controller/UserRegesterController.js";
import UserLoginController from "../controller/UserLoginController.js";
import authorization from "../middlewares/authorization.js";

const router = express.Router();

router.post("/register", validationInfo, UserRegisterController);
router.post("/login", validationInfo, UserLoginController);
router.get("/is-verify", authorization, async (req, res) => {
  try {
    console.log(`A new user login`);
    res.json(true);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
});

export default router;
