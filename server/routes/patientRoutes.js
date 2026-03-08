const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");


// ADD PATIENT
router.post("/add", async (req, res) => {
  try {

    const patient = new Patient(req.body);

    await patient.save();

    res.status(201).json({
      message: "Patient added successfully",
      patient
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// GET ALL PATIENTS
router.get("/", async (req, res) => {
  try {

    const patients = await Patient.find();

    res.json(patients);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// UPDATE PATIENT
router.put("/:id", async (req, res) => {
  try {

    const updatedPatient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedPatient) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    res.json({
      message: "Patient updated successfully",
      patient: updatedPatient
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// DELETE PATIENT
router.delete("/:id", async (req, res) => {
  try {

    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    res.json({
      message: "Patient deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;