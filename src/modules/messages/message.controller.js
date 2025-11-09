import { Router } from "express";
import { getmessage, sendmassge } from "./message.service.js";
import { validation } from "../../middleware/validation.js";
import { sendmessageValidat } from "./message.validation.js";
import Authentcated from "../../middleware/auth.js";
const messageRouter=Router()

messageRouter.post("/",validation(sendmessageValidat), sendmassge)
messageRouter.get("/getmessage",Authentcated, getmessage)


export default messageRouter 