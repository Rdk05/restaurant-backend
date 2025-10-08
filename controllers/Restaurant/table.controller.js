import table from "../../models/table.js";
import { errorResponse, successResponse } from "../../utils/commanFunction.js";

const createTable = async (req,res) => {
    try {
        const {tableName, capacity, tableShape} = req.body;
        const insertData = {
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
   const getData = await table.find();
   return successResponse(res, "success", getData).select("-__v -updatedAt")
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


// const editTable = async (req,res) => {
//   try {
//     const {}
//   } catch (error) {
    
//   }
// }




export default {tableList, createTable, tableDetails};

