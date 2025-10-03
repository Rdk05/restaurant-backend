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

const tableDetails = async (req, res) => {
  try {
    const tabledetails = {
      tableName: "abc",
    };

    return res.status(200).json(tabledetails);
  } catch (error) {
    console.error("Error in tableDetails:", error);
    return res.status(500).json({ message: "Something went wrong", error });
  }
};




export default {tableDetails, createTable};

