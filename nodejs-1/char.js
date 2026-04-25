const { charData } = require("./Character");
const { defaultpath, defaultpath2 } = require("./constants/Definefilepath");
const { readJson } = require("./utilities/util");

const characters = readJson(defaultpath);
const planets = readJson(defaultpath2);
module.exports = {
  charData,
  planets,
};
