import checkDB from "./DB/CDB.js";
import messageRouter from "./modules/messages/message.controller.js";
import userRouter from "./modules/users/user.controller.js";
import { globalhandellerError } from "./utils/error/index.js";
// import { resolve } from "path";
// import { config } from "dotenv";
// config({ path: resolve(__dirname, "./config.env") });

const bootstrap = (app, express) => {
  app.use(express.json());
  app.use("/users", userRouter);
  app.use("/message", messageRouter);
  checkDB();

  app.use("*", (req, res) => {
    res.status(400).json("this url is wrong ");
  });

  app.use(globalhandellerError);
};

export default bootstrap;
