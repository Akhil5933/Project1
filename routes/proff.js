import express from "express";
import { setAvailability, cancelAppointments } from "../controllers/proff.js";

import { updateSlot } from "../controllers/proff.js";   //added

import { authMiddleware } from "../middleware/auth.js"; 
import { profMiddleware } from "../middleware/auth.js"; 
import { Availability } from "../models/availability.js";

const router = express.Router();


router.post("/availability", authMiddleware,profMiddleware, setAvailability);

router.put("/update-slot/:id", updateSlot);      //added

router.get("/test", (req, res) => {
   res.json({ message: "working" });
});                                       // added for testing

router.get("/all-slots", async (req, res) => {

   const slots = await Availability.find();

   res.json(slots);

});                                   //added

// Route to cancel appointments between professor and student - Only accessible to professors
router.patch("/cancel-appointments/:studentId", authMiddleware, profMiddleware, cancelAppointments);

export default router;
