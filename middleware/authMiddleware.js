import jwt from "jsonwebtoken";

export function authorize(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.redirect("/auth/login");
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = {
            userId: decoded.userId,
            isAdmin: decoded.isAdmin,
            isBlocked: decoded.isBlocked,
        };
        next();
    } catch (err) {
        console.error(err);
        return res.redirect("/auth/login");
    }
}

export function redirectIfAuthenticated(req, res, next) {
    const token = req.cookies.token;
    if (!token) return next();

    try {
        jwt.verify(token, process.env.JWT_SECRET);
        return res.redirect("/app");
    } catch {
        return next();
    }
}

export function requireAdmin(req, res, next) {
    if (!req.user.isAdmin) {
        res.status(403).send("error");
    }
    next();
}
