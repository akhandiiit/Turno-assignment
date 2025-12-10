const express = require("express");
const router = express.Router();
const vehicleController = require("../controllers/vehicleController");

router.get("/", vehicleController.getVehicles);
router.get("/summary", vehicleController.getSummary); 
router.get("/:id", vehicleController.getVehicle);
router.post("/", vehicleController.addVehicle);

module.exports = router;
