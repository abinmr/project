import express from "express";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import UserModel from "../models/UserModel";
import noCache from "../middleware/removeCache";
import { redirectIfAuthenticated } from "../middleware/authMiddleware";

const router = express.Router();
dotenv.config({ quiet: true });

router.get("/login", redirectIfAuthenticated, noCache, (req, res) => {
    res.render("login");
});

router.get("/signup", redirectIfAuthenticated, noCache, (req, res) => {
    res.render("signUp");
});

router.post("/signup", async (req, res) => {
    const { email, password } = req.body;
    const userExist = await UserModel.findOne({ email: email });
    if (userExist) {
        return res.status(400).render("signup", { error: "User already exists. please login" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        const result = await UserModel.create({
            email: email,
            password: hashedPassword,
        });
        console.log(result);
        res.render("app");
    } catch (err) {
        console.error(err);
    }
    res.redirect("/auth/login");
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email: email });

    if (!user) {
        return res.status(401).render("login", { error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).render("login", { error: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user._id, isAdmin: user.isAdmin, isBlocked: user.isBlocked }, process.env.JWT_SECRET);
    res.cookie("token", token, { httpOnly: true });
    res.redirect("/app");
});

router.post("/logout", (req, res) => {
    res.clearCookie("token", { httpOnly: true });
    res.redirect("/auth/login");
});

export default router;
