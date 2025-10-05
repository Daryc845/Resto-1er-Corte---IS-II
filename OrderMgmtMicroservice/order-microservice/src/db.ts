import mongoose from "mongoose";

const MONGO_URI = "mongodb+srv://johangil_db_user:JTXfuhvQDM4yIxFD@cluster0.h1dtsbr.mongodb.net/OrderDB";

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Conectado a MongoDB Atlas");
  } catch (error) {
    console.error("❌ Error conectando a MongoDB:", error);
    process.exit(1);
  }
};
