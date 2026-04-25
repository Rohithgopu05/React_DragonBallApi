const express = require("express");
const cors = require("cors");
const { characters, charData, planets } = require("./char");
const { validateNewChar } = require("./validations/addValidations");
const { addnewcharcrtl } = require("./controllers/addController");
const { validatedelechar } = require("./validations/deletevalidations");
const { delecontroller } = require("./controllers/deleteController");
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

// console.log(characters);
app.get("/getPlanets", (req, res) => {
  res.status(200).json(planets);
});
app.get("/getcharacters", (req, res) => {
  res.status(200).json(charData);
});
app.post("/addNewCharacter", validateNewChar, addnewcharcrtl);
app.post("/deleteCharacter", validatedelechar, delecontroller);
app.listen(8900, () => {
  console.log(`server running at 8900`);
});
