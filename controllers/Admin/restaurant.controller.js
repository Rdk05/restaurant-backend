import bcrypt from "bcryptjs";
import user from "../../models/user.js";
import { successResponse } from "../../utils/commanFunction.js";
import { ROLE } from "../../utils/constants.js";

const creatRestaurant = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const insertData = {
      name,
      email,
      phone,
      password: hashedPassword,
      role: ROLE.RESTAURANT,
    };
    const newRestaurant = new user(insertData);
    await newRestaurant.save();
    return successResponse(
      res,
      "Restaurant user created successfully",
      newRestaurant
    );
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};


export default creatRestaurant;