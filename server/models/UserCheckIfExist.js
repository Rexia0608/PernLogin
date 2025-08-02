import db from "../config/db.js";

const UserCheckIfExist = async (data) => {
  try {
    const newData = await db.query(
      "SELECT * FROM users WHERE user_email = $1",
      [data.email]
    );
    return newData.rows;
  } catch (error) {
    console.log(error);
  }
};

export default UserCheckIfExist;
