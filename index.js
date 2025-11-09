import express from "express";
import bootstrap from "./src/app.cpntroller.js";
import path from "node:path"
import * as dotenv from "dotenv"
dotenv.config({});

const app = express();
const port = process.env.PORT;

bootstrap(app, express);

app.listen(port, () => {
  console.log(`server is worrk on port ${port}`);
});
  