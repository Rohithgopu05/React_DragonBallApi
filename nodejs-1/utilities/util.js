const fs = require("fs");
const { defaultpath } = require("../constants/Definefilepath");

const readJson = (filepath) => {
  try {
    const readfile = fs.readFileSync(filepath);
    const jsonobjfile = JSON.parse(readfile);
    return jsonobjfile;
  } catch (error) {
    console.log(error);
  }
};
const WriteJson = (filepath, data) => {
  try {
    fs.writeFileSync(filepath, JSON.stringify(data));
    return;
  } catch (error) {
    console.log(error);
  }
};

const deletejson = (filepath, data) => {
  try {
    fs.writeFileSync(filepath, JSON.stringify(data));
    return;
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  readJson,
  WriteJson,
  deletejson,
};
