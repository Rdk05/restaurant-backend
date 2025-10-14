import menu from "../../models/menu.js";
import { errorResponse, successResponse } from "../../utils/commanFunction.js";

const createMenu = async (req, res) => {
  try {
    const { menuName, category, price, description, imageUrl, status } =
      req.body;
    if (!menuName || !category || !price) {
      return errorResponse(res, "Menu name, category, and price are required");
    }
    const insertData = {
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
    const getMenu = await menu
      .find()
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
      .populate("category", "categoryName")
      .select("-__v");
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
    await menu.findByIdAndDelete(id);
    return successResponse(res, "menu item deleted successfully");
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

export default { createMenu, listMenu, detailsMenu, editMenu, deleteMenu };
