import { Router } from "express";
import { UserControllers } from "../controllers/UserControllers";

const router_auth = Router();

router_auth.post('/register', UserControllers.registerUser);

export { router_auth };