import roles from "./roles.js";

export default function can(permission) {
  return (req, res, next) => {
    const userRole = req.user?.role;

    // إذا ما في role
    if (!userRole) {
      return res.status(403).json({ error: "Access denied" });
    }

    // صلاحيات الدور
    const permissions = roles[userRole];

    if (!permissions) {
      return res.status(403).json({ error: "Access denied" });
    }

    // تحقق من الصلاحية
    if (permissions.includes(permission)) {
      return next();
    }

    return res.status(403).json({ error: "Access denied" });
  };
}
