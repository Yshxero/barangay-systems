import { Response, Request, NextFunction } from "express";
import { verifyToken } from "../config/jwt";
import jwt, { JwtPayload } from "jsonwebtoken";

export interface JWTPayload {
    userID: string;
    userName: string;
    userEmail: string;
}

export interface AuthRequest extends Request {
    user?: JWTPayload;
}

type Decoded = JwtPayload & Partial<JWTPayload>;

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(500).json({ message: "Server misconfigured: JWT token missing" });
    }

    try {
        const decoded = verifyToken(token) as Decoded;

        if (!decoded.userID) {
            return res.status(401).json({ message: "Invalid token payload" });
        }

        req.user = {
            userID: decoded.userID,
            userName: decoded.userName ?? "",
            userEmail: decoded.userEmail ?? "",
        };

        return next();
    } catch {
        return res.status(401).json({ message: "Invalid token" });
    }
};
