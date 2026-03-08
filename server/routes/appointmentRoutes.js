const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");


// CREATE APPOINTMENT
router.post("/add", async (req, res) => {
  try {

    const { patientId, doctorId, date, time } = req.body;

    if (!patientId || !doctorId || !date || !time) {
      return res.status(400).json({
        message: "Patient, Doctor, Date and Time are required"
      });
    }

    const appointment = new Appointment({
      patientId,
      doctorId,
      date,
      time
    });

    await appointment.save();

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// GET ALL APPOINTMENTS
router.get("/", async (req, res) => {
  try {

    const appointments = await Appointment.find()
      .populate("patientId")
      .populate("doctorId");

    res.json({
      total: appointments.length,
      appointments
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// GET SINGLE APPOINTMENT
router.get("/:id", async (req, res) => {
  try {

    const appointment = await Appointment.findById(req.params.id)
      .populate("patientId")
      .populate("doctorId");

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    res.json(appointment);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// UPDATE APPOINTMENT
router.put("/:id", async (req, res) => {
  try {

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedAppointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    res.json({
      message: "Appointment updated successfully",
      appointment: updatedAppointment
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// DELETE APPOINTMENT
router.delete("/:id", async (req, res) => {
  try {

    const deletedAppointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!deletedAppointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    res.json({
      message: "Appointment cancelled successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/add", async (req, res) => {
  try {

    const { patientId, doctorId, date, time } = req.body;

    // check if slot already booked
    const existing = await Appointment.findOne({
      doctorId,
      date,
      time
    });

    if (existing) {
      return res.status(400).json({
        message: "This time slot is already booked"
      });
    }

    const appointment = new Appointment({
      patientId,
      doctorId,
      date,
      time
    });

    await appointment.save();

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;