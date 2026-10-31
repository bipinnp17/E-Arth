export const authorizeRole = (...allowedRoles) => {
    return (req, res, next) => {
        //whether the user is authincated
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required."
            });
        }
        // check whether the user's role is allowed
        if(!allowedRoles.includes(req.user.role)){
        return res.status(403).json({
            success: false,
            message: "You do not have a permission to perform this action."
        });
    }
    next();
    };
};