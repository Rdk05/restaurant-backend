import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { errorResponse, getUser, successResponse } from "../../utils/commanFunction.js";
import user from "../../models/user.js";
import mongoose from "mongoose";


const RestaurantLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const restaurantData = await user.findOne({ email: email.trim() });
    if (!restaurantData) {
      return errorResponse(res, "User not found");
    }
    const isMatched = bcrypt.compare(password, restaurantData.password);
    if (!isMatched) {
      return errorResponse(res, "Incorrect Password");
    }

    const signData = {
      _id: restaurantData._id,
    };

    const token = jwt.sign(signData, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });

    restaurantData.token = token;
     await restaurantData.save();

    const result = await getUser({
        _id: new mongoose.Types.ObjectId(restaurantData._id)
    })

    return successResponse(
      res,
      "Restaurant login successfully",
      result
    );
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

export default RestaurantLogin;
