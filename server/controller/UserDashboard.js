import express from "express";
import authorization from "../middlewares/authorization.js";
import db from "../config/db.js";

const router = express.Router();

router.get("/", authorization, async (req, res) => {
  try {
    const userDataFind = await db.query(
      "SELECT user_name, user_email FROM users WHERE user_id = $1",
      [req.user]
    );
    res.status(201).json(userDataFind.rows[0]);
  } catch (error) {
    console.error("Error in GET /dashboard:", error.message);
    res.status(500).send("Server Error");
  }
});

export default router;
