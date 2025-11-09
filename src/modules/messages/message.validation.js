import joi from "joi";
import { GeneralRoules } from "../../utils/generalRouls.js";




export const sendmessageValidat={
    body:joi.object({
        content:joi.string().min(1).required(),
        userId:GeneralRoules.id.required()
    })
}