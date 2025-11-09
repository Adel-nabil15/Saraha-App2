import joi from "joi";
import { Types } from "mongoose";

const idvalidation = (value, helper) => {
  const isValid = Types.ObjectId.isValid(value);
  return isValid ? value : helper.message(`invalid id ${value}`);
};

export const GeneralRoules = {
  id: joi.custom(idvalidation),

  Headers: joi.object({
    authorization: joi.string().required(),
    host: joi.string(),
    "Cache-Control": joi.string(),
    "Postman-Token": joi.string(),
    "User-Agent": joi.string(),
    Accept: joi.string(),
    "Accept-Encoding": joi.string(),
    Connection: joi.string(),
    "Content-Type": joi.string(),
    "Content-Length": joi.string(),
  }),
};
