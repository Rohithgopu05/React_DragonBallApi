const { defaultpath } = require("../constants/Definefilepath");
const { deleservice } = require("../services/deleteservice");
const { deletejson } = require("../utilities/util");

const delecontroller = (req, res) => {
  const { id } = req.body;

  const characters = deleservice();
  const data = characters.filter((eachitem) => eachitem.id !== id);
  deletejson(defaultpath, data);
  res.status(200).json({
    code: "0000",
    message: "successfully character deleted",
    details: characters,
  });
};
module.exports = {
  delecontroller,
};
