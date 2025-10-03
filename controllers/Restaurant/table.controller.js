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

export default tableDetails;
