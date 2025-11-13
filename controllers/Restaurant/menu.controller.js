import mongoose from "mongoose";
import { errorResponse, successResponse } from "../../utils/commanFunction.js";
import menu from "../../models/menu.js";
import Category from "../../models/category.js";

const createMenu = async (req, res) => {
  try {
    const { _id } = req.user
    const { menuName, category, price, description, imageUrl, status } =
      req.body;
    if (!menuName || !category || !price) {
      return errorResponse(res, "Menu name, category, and price are required");
    }
     if (!mongoose.Types.ObjectId.isValid(category)) {
      return errorResponse(res, "Invalid category ID format");
    }
    const categoryData = await Category.findById(category)
     if (!categoryData) {
      return errorResponse(res, "Category not found");
    }
    const insertData = {
      restaurantID : _id,
      menuName,
      category,
      price,
      description,
      imageUrl,
      status,
    };
    const menuCreated = await menu.create(insertData)
    return successResponse(res, "menu added successfully", menuCreated);
  } catch (error) {
    errorResponse(res, error.message, error);
  }
};

const listMenu = async (req, res) => {
  try {
    const {_id} = req.user
    const categoryId = req.query.category;
    const findJson = {restaurantID: _id}
    // console.log("findjson1", findJson)
    if(categoryId){
      findJson.category = categoryId;
    }
    // console.log("findjson2", findJson)
    const getMenu = await menu
      .find(findJson).sort({createdAt : -1})
      .populate("category", "categoryName")
      .select("-__v");
    return successResponse(res, "success", getMenu);
  } catch (error) {
    errorResponse(res, error.message, error);
  }
};

const detailsMenu = async (req, res) => {
  try {
    const { id } = req.query;
    const getSingleMenu = await menu
      .findById(id)
      .populate("category", "categoryName description")
      .select("-__v");
      if(!getSingleMenu){
        return errorResponse(res, "Menu not found")
      }
    return successResponse(res, "success", getSingleMenu);
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

const editMenu = async (req, res) => {
  try {
    const { id, menuName, category, price, description, imageUrl } = req.body;
    const updateData = {
      menuName,
      category,
      price,
      description,
      imageUrl,
    };
    const updatedMenu = await menu.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );
    return successResponse(res, "menu item updated succeessfully", updatedMenu);
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

const deleteMenu = async (req, res) => {
  try {
    const { id } = req.query;
     if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse(res, "Invalid ID format");
    }

    await menu.findByIdAndDelete(id);
    
    return successResponse(res, "menu item deleted successfully");
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

export default { createMenu, listMenu, detailsMenu, editMenu, deleteMenu };
