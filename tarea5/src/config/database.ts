import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("La variable de entorno MONGO_URI no esta definida");
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("Conectado a MongoDB:", mongoUri);
  } catch (error) {
    console.error("Error al conectar a MongoDB:", error);
    process.exit(1);
  }
};
