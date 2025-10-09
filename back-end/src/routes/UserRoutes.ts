import { Router } from "express";
import { fetchUsers } from "../controllers/UserController";

const router = Router();

// GET all users
router.get("/users", fetchUsers);

export default router;
