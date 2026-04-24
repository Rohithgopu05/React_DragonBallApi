const { charData } = require("./Character");
const { defaultpath } = require("./constants/Definefilepath");
const { readJson } = require("./utilities/util");

const characters = readJson(defaultpath);
module.exports = {
  charData,
};
