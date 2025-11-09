import mongoose from "mongoose";

const messageschema = new mongoose.Schema({
  content: {
    type: String,
    requred: true,
    minLingth: 1,
    trim: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
});

const MessageModel = mongoose.model("message", messageschema);

export default MessageModel;
