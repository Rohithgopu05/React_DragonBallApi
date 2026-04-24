const { ReqMissingField } = require("../utilities/MissingCharFields");

const validateNewChar = (req, res, next) => {
  const requiredFields = [
    "id",
    "Name",
    "ki",
    "maxKi",
    "race",
    "gender",
    "description",
    "image",
    "affiliation",
    "deletedAt",
  ];
  const missingfields = ReqMissingField(requiredFields, req.body);
  if (missingfields) {
    res.status(404).json({
      code: "9999",
      message: "error",
      detail: missingfields,
    });
    return;
  }
  next();
};

module.exports = {
  validateNewChar,
};
