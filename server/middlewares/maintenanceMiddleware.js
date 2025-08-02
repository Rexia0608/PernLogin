const maintenanceMiddleware = (req, res, next) => {
  const isMaintenance = false; // ✅ fix

  if (isMaintenance) {
    return res.status(503).json({
      status: "down",
      message: "🛠️ Server is under maintenance. Please try again later.",
      maintenance: true,
    });
  }

  next();
};

export default maintenanceMiddleware;
