import db from "../config/db.js";

const UserRegisterModel = async (data) => {
  try {
    const newData = await db.query(
      "INSERT INTO users (user_name, user_email, user_password) VALUES ($1, $2, $3) RETURNING *",
      [data.name, data.email, data.hashPass]
    );
    return newData.rows[0];
  } catch (error) {
    console.log(error);
  }
};

export default UserRegisterModel;
