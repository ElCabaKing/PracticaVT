import { Router } from "express";
import { UserController } from "../controllers/user.controller";

export const userRoutes = (controller: UserController): Router => {
    const router = Router();
    router.get('/get', controller.getAll);
    return router
}