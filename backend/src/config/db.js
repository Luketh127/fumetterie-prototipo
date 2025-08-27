import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

mongoose.set("strictQuery", true);

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error("MONGO_URI mancante nelle variabili d'ambiente");
  process.exit(1);
}

mongoose
  .connect(uri)
  .then(() => console.log("✅ Connesso a MongoDB"))
  .catch((err) => {
    console.error("Errore connessione MongoDB:", err.message);
    process.exit(1);
  });
