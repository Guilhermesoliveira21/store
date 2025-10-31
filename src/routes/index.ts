import { Router } from "express";
import { router_auth } from "./auth.route";

const appRouter = Router();

appRouter.use('/auth', router_auth)

export { appRouter };