import MessageModel from "../../DB/models/message.model.js";
import Usermodel from "../../DB/models/user.model.js";
import { asynchandeler } from "../../utils/index.js";

// -----------------------------sendmassge---------------------------------------------
export const sendmassge = asynchandeler(async (req, res, next) => {
  const { content, userId } = req.body;
  if (!(await Usermodel.findOne({ _id: userId, freezeAcount: false }))) {
    return next(new Error("user not found"));
  }

  const message = await MessageModel.create({ content, userId });
  res.status(200).json({ msg: "done", message });
});

// -----------------------------getmessage---------------------------------------------
export const getmessage = asynchandeler(async (req, res, next) => {
  const message = await MessageModel.find({ userId: req.user._id }).populate([
    {
      path: "userId",
      select: "name email",
    },
  ]);
  res.status(200).json({ msg: "done", message });
});
