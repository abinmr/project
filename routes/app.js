import express from "express";
import { authorize, redirectIfAuthenticated, requireAdmin } from "../middleware/authMiddleware";
import UserSchema from "../models/UserModel";

const appRouter = express.Router();

appRouter.get("/", authorize, async (req, res) => {
    if (req.user.isBlocked) {
        console.log(req.user.isBlocked);
        return res.redirect("/app/blocked");
    }
    if (req.user.isAdmin) {
        return res.redirect("/app/admin");
    }
    res.render("app");
});

appRouter.get("/admin", authorize, requireAdmin, async (req, res) => {
    if (req.user.isAdmin) {
        const userDetails = await UserSchema.find({ isAdmin: { $ne: true } });
        return res.render("admin", { users: userDetails });
    }
});

appRouter.post("/admin/search", async (req, res) => {
    const { search } = req.body;
    const userDetails = await UserSchema.find({ email: { $regex: `^${search}` } });
    return res.render("admin", { users: userDetails });
});

appRouter.get("/blocked", (req, res) => {
    res.render("blocked");
});

appRouter.patch("/admin/users/:id", authorize, async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: "Forbidden" });
    }
    const { id } = req.params;
    const { email, isBlocked } = req.body;
    try {
        const updatedDetails = await UserSchema.findByIdAndUpdate(id, {
            email: email,
            isBlocked: isBlocked,
        });
        console.log(updatedDetails);
    } catch (err) {
        console.error(err);
    }
});

appRouter.delete("/admin/users/:id", authorize, async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: "Forbidden" });
    }
    const { id } = req.params;
    try {
        const deleteDetails = await UserSchema.deleteOne({ _id: id });
        console.log(deleteDetails);
    } catch (err) {
        console.error(err);
    }
});

export default appRouter;
