const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");


// ADD DOCTOR
router.post("/add", async (req, res) => {
  try {
    const { name, specialization, experience, phone } = req.body;

    const doctor = new Doctor({
      name,
      specialization,
      experience,
      phone
    });

    await doctor.save();

    res.status(201).json({
      message: "Doctor added successfully",
      doctor
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


// GET ALL DOCTORS
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


// UPDATE DOCTOR
router.put("/:id", async (req, res) => {
  try {

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedDoctor) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    res.json({
      message: "Doctor updated successfully",
      doctor: updatedDoctor
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// DELETE DOCTOR
router.delete("/:id", async (req, res) => {
  try {

    const doctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    res.json({
      message: "Doctor deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE DOCTOR AVAILABILITY
router.put("/availability/:id", async (req, res) => {
  try {

    const { days, startTime, endTime } = req.body;

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      {
        availability: {
          days,
          startTime,
          endTime
        }
      },
      { new: true }
    );

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    res.json({
      message: "Doctor availability updated",
      doctor
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;