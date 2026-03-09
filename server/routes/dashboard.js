// routes/dashboard.js
const express = require("express");
const router = express.Router();

// Import models
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");

// GET /dashboard - get counts
router.get("/", async (req, res) => {
  try {
    const patientCount = await Patient.countDocuments();
    const doctorCount = await Doctor.countDocuments();
    const appointmentCount = await Appointment.countDocuments();

    res.status(200).json({
      patients: patientCount,
      doctors: doctorCount,
      appointments: appointmentCount
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;