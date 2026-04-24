const { characters } = require("../char");
const { defaultpath } = require("../constants/Definefilepath");
const { addnewcharservice } = require("../services/addCharService");
const { WriteJson } = require("../utilities/util");
const addnewcharcrtl = (req, res) => {
  const payload = req.body;
  const characterRes = addnewcharservice();
  characterRes.items.push(payload);
  WriteJson(defaultpath, characterRes);
  res.status(200).json({
    code: "0000",
    message: "Successfully added",
    details: characters,
  });
};
module.exports = {
  addnewcharcrtl,
};
