import user from "./../models/user.js"

export const successResponse = (res, message, data = {}, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

export const errorResponse = (res, message, errors = null, statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors
  });
};



export const getUser = async (data = {}) => {
  const response = await user.findOne(data).select("-password -__v -isDelated")
  return response
}