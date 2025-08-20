import { Router } from "express";
import { login } from "./controllers/user.controllers.js";


const router = Router()

router.route("/login").get(login)


export default router