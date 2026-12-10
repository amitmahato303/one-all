import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (req, res) => {
  const database =
    mongoose.connection.readyState === 1
      ? "connected"
      : "disconnected";

  return res.status(200).json({
    success: true,
    message: "OneForAll API is running",
    data: {
      service: "oneforall-backend",
      database,
      timestamp: new Date().toISOString()
    }
  });
});

export default router;