import jwt from "jsonwebtoken";

const authmiddleware = async (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(401).json({ success: false, message: "Not Authorized, Login Again" });
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = token_decode.id;
        next();
    } catch (error) {
        console.log("Error in authmiddleware:", error);
        res.status(401).json({ success: false, message: "Invalid Token" });
    }
}

export default authmiddleware;
