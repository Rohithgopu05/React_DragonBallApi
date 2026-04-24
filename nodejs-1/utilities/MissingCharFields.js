const ReqMissingField = (requiredFields, requestbody) => {
  missingFiled = [];

  requiredFields.map((eachitem) => {
    if (!requestbody[eachitem]) {
      missingFiled.push(eachitem);
    }
  });
  if (missingFiled.length > 0) {
    return missingFiled;
  }
};
module.exports = {
  ReqMissingField,
};
