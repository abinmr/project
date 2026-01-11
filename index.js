import express from "express";
import bodyParser from "body-parser";
import router from "./routes/auth";
import appRouter from "./routes/app";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const app = express();
const PORT = 3000;
const MONGOURL = process.env.MONGO_DB_URL;

mongoose
    .connect(MONGOURL)
    .then(() => {
        console.log("Database connected");
    })
    .catch(() => {
        console.log("Error connecting with datbase");
    });

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));
app.use("/auth", router);
app.use("/app", appRouter);

app.get("/", (req, res) => {
    res.redirect("/auth/login");
});

app.use((req, res, next) => {
    res.status(404).render("error");
});

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});
