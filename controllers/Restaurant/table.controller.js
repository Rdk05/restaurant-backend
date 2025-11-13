import table from "../../models/table.js";
import { errorResponse, successResponse } from "../../utils/commanFunction.js";

const createTable = async (req,res) => {
    try {
        const {tableName, capacity, tableShape} = req.body;
        const userID = req.user._id;
        const insertData = {
          restaurantID: userID,
            tableName,
            capacity,
            tableShape
        }
        const tableCreated = await table.create(insertData)
        return successResponse(res, "Table created successfully", tableCreated);
    } catch (error) {
        return errorResponse(res, error.message, error)
    }
}

const tableList = async (req, res) => {
  try {
    const userId = req.user._id;
   const getData = await table.find({restaurantID: userId}).select("-__v -updatedAt");
   return successResponse(res, "success", getData)
  } catch (error) {
     return errorResponse(res, error.message, error);
  }
};

const tableDetails = async (req,res) => {
  try {
    const {id} = req.query;
    const getSingleDetails = await table.findById(id).select("-__v")
    return successResponse(res, "success", getSingleDetails)
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
}


const editTable = async (req,res) => {
  try {
    const {id, tableName,capacity,tableShape} = req.body;
    const updatedData = {
      tableName,
      capacity,
      tableShape
    }

    const updatedTable = await table.findByIdAndUpdate(id, {$set: updatedData}, {new: true}).select("-__v");
    return successResponse(res, "Updated successfully", updatedTable);
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
}

const deleteTable = async (req,res) => {
  try {
    const {id} = req.query;
    await table.findByIdAndDelete(id);
    return successResponse(res, "Table deleted successfully")
  } catch (error) {
    return errorResponse(res, error.message, error);
  }
}




export default {tableList, createTable, tableDetails, editTable, deleteTable};

