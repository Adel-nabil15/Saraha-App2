import { EventEmitter } from "events";
import Send_email from "../../service/Sendemail.js";
import { GeneratToken } from "../token/generate.token.js";
export const eventEmitter = new EventEmitter();

eventEmitter.on("sendemail", async (data) => {
  const { email } = data;
  const token = await GeneratToken({
    payload: { email },
    SEGNETURE: process.env.SENDEMAIL_TOKEN,
  });
  const link = `http://localhost:4000/users/confirmed/${token}`;
  await Send_email(
    email,
    "Confirmed Me",
    `<a href="${link}">confirmed me</a>`
  )
});
