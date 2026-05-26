import express from "express";
import { register ,login,getUserProfile, bookAppointment,getAllUsers, getAllAppointments} from "../controllers/user.js"; 
import { authMiddleware } from "../middleware/auth.js";  //added
import { getAppointments } from "../controllers/user.js"; //added
const router = express.Router();

// Route for registering a user
router.post("/register", register);
router.post("/login", login);
router.get("/profile/:id", getUserProfile);
router.post(
  "/book",
  authMiddleware,
  bookAppointment
);          //added
router.get("/all-users", getAllUsers);
router.get("/all-appointments", getAllAppointments);

router.get("/appointments", authMiddleware, getAppointments);//added

export default router;
