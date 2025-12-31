import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import type { IUser } from "../types/type.js";

declare module "express-serve-static-core" {
  interface Request {
    user?: IUser;
  }
}

export const createToken = (userId: string): string => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not defined");
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "365d" });
};

export const sendToken = (userId: string, res: Response): string => {
  const token = createToken(userId);
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return token;
};

export const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token =
      req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : req.cookies?.token;
        console.log("🔹 Received Token:", token);

    if (!token) return res.status(403).json({ message: "No token provided" });

    const payload = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
    console.log("✅ Token payload:", payload);
    const user = await User.findById(payload.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};


