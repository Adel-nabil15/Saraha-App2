import mongoose from "mongoose";

const checkDB = async () => {
  mongoose
    .connect(process.env.CON_DB_SERVER)
    .then(() => {
      console.log("DB is connection");
    })
    .catch((error) => {
      console.log("there is error in connetion", error);
    });
};

export default checkDB;
