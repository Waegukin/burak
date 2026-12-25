import express from "express";
import path from "path"; // core package
import router from "./router";

/** 1-ENTRANCE */ // Kirish
const app = express(); // app ni chaqirvolamiz
app.use(express.static(path.join(__dirname, "public"))); // static folderga aylantirib berdi
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // API sifatida request bo'layotgan json data larni o'tkazishga ruxsat berdik

/** 2-SESSIONS */

/** 3-VIEWS */
app.set("views", path.join(__dirname, "views")); // view sifatida ejs ni ishlatishni buyurdik va views folderiga yo'naltirdik
app.set("view engine", "ejs");

/** 4-ROUTERS */
app.use("/", router); // Middleware Design Pattern

export default app;
