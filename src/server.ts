import dotenv from "dotenv"; // Dotenv package ni ichidan dotenv ni chaqirib beradi
dotenv.config({ path: "src/.env" }); // execut qiladi

import mongoose from "mongoose"; // mongoode ni chaqirdik

mongoose
  .connect(process.env.MONGO_URL as string, {}) // MongoDB ga ulaymiz
  .then((data) => {
    console.log("MongoDB connection succeed");
    const PORT = process.env.PORT ?? 3003;
  })
  .catch((err) => console.log("ERROR on connection MongoDB", err)); // Bular ERROR yoki succeed natijalari
