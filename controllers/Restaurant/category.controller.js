import category from "../../models/category.js";
import { errorResponse, successResponse } from "../../utils/commanFunction.js";

const createCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;
    if (!categoryName) {
      return errorResponse(res, "Category name is required");
    }

    const existingCategory = await category.find({
      categoryName: categoryName.trim(),
    });

    if (!existingCategory) {
      errorResponse(res, "Category already exists");
    }

    const insertData = {
      categoryName,
      description,
    };
    const categoryCreated = await category.create(insertData);
    return successResponse(
      res,
      "Category created successfully",
      categoryCreated
    );
  } catch (error) {
    errorResponse(res, error.message, error);
  }
};

const categoryList = async (req, res) => {
  try {
    const getCategory = await category
      .find()
      .select("-updatedAt -createdAt -__v");
    return successResponse(res, "success", getCategory);
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

const categoryDetails = async (req, res) => {
  try {
    const { id } = req.query;
    const getSingleCategory = await category.findById(id).select("-__v");
    return successResponse(res, "success", getSingleCategory);
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

const categoryEdit = async (req, res) => {
  try {
    const { id, categoryName, description } = req.body;
    const updatedData = {
      categoryName,
      description,
    };
    const updatedCategory = await category.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true }
    ).select("-__v");
    return successResponse(res, "Updated successfully", updatedCategory);
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.query;
    // console.log(req.query.id)
    await category.findByIdAndDelete(id);
    return successResponse(res, "Category deleted successfully");
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
};

export default {
  createCategory,
  categoryList,
  categoryDetails,
  categoryEdit,
  deleteCategory,
};
