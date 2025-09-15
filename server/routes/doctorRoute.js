const express = require("express");
const route = express.Router();
const doctorController= require("../controllers/doctorController");

route.post("/doctorsave",  doctorController.doctorSave);
route.get("/doctordisplay", doctorController.doctorDisplay);


module.exports= route;