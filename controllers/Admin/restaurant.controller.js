import bcrypt from "bcryptjs";
import user from "../../models/user.js";
import { errorResponse, successResponse } from "../../utils/commanFunction.js";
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

const restaurantList = async (req, res) => {
  try {
    const getData = await user.find({ role: ROLE.RESTAURANT }).select("name email phone role status createdAt updatedAt");
    return successResponse(res, "success", getData);
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

const detailsRestaurant = async (req, res) => {
  try {
    const { id } = req.query;
    const getSingleDetails = await user.findById(id).select("-password -__v -isDelated");
    return successResponse(res, "success", getSingleDetails);
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};


const editRestaurant = async (req,res) => {
    try {
        const {id, name, email, phone} = req.body;
        const updatedData = {
            name: name,
            email: email,
            phone: phone
        }
        const updatedUser = await user.findByIdAndUpdate(id, {$set: updatedData}, { new: true }).select("-password -__v -isDelated")
        return successResponse(res, "Restaurant updated successfully", updatedUser)
    } catch (error) {
        return errorResponse(res, error.message, error);
    }
}


const deleteRestaurant = async (req,res) => {
   try {
     const {id} = req.query;
     await user.findByIdAndDelete(id);
     return successResponse(res, "Restaurant deleted successfully")
   } catch (error) {
    return errorResponse(res, error.message, error);
   }
    
}

export default { creatRestaurant, restaurantList, detailsRestaurant, editRestaurant, deleteRestaurant };
