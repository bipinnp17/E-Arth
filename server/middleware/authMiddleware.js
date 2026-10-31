import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. Please log in."
            });
        }
        //extract token
            const token = authHeader.split(" ")[1];

            //verify tkn
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );
            //attach authenticated user information to the req
            req.user = {
                id: decoded.userId,
                role: decoded.role
            };
            //continue to the requested route
            next();
        }catch (error) {
            console.error("JWT Verification Error:", error.name, error.message);
            
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token. Please log in again."
            });
    }
};

export const adminOnly = (req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only."
        });
    }
    next();

};