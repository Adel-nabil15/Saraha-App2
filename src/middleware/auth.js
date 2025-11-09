import jwt from "jsonwebtoken";
import Usermodel from "../DB/models/user.model.js";
import { asynchandeler } from "../utils/error/index.js";

export const roles = {
  User: "user",
  Admin: "admin",
};
const Authentcated = asynchandeler(async (req, res, next) => {
  const { authorization } = req.headers;

  const [perfex, token] = authorization.split(" ");
  if (!perfex || !token) {
    return next(new Error("error in authorization", { cause: 400 }));
  }

  let TOKEN = undefined;
  if (perfex == "Bearer") {
    TOKEN = process.env.USER_TOKEN;
  } else if (perfex == "admin") {
    TOKEN = process.env.ADMIN_TOKEN;
  } else {
    return next(new Error("error in bearer token", { cause: 400 }));
  }

  const decoder = jwt.verify(token, TOKEN);
  if (!decoder?.email) {
    return next(new Error("this email not exist", { cause: 400 }));
  }
  const user = await Usermodel.findOne({ email: decoder.email });
  if (!user) {
    new Error("user not found", { cause: 400 });
  }

  if (user.freezeAcount) {
    return next(new Error("sorry Acount is freeze", { cause: 400 }));
  }

  if (parseInt(user?.passwordChangedAT?.getTime() / 1000) > decoder.iat) {
    return next(
      new Error("token is change please login again", { cause: 400 })
    );
  }
  
  

  // if (user?.passwordChangedAT && parseInt(user.passwordChangedAT.getTime() / 1000) > decoder.iat) {
  //   return next(new Error("Token has changed, please login again", { cause: 400 }));
  // }

  req.user = user;
  next();
});

export const Authorization = (accessrole = []) => {
  return asynchandeler(async (req, res, next) => {
    if (!accessrole.includes(req.user.role)) {
      next(new Error("this email not allow ", { cause: 400 }));
    }
    next();
  });
};
export default Authentcated;
