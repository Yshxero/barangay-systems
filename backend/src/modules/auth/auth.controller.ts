import { logger } from "../../core/logger/Logger";
import { register, login } from "./auth.service";
import { RequestHandler } from "express";

export const registerController: RequestHandler = async (req, res) => {
    try {
        const result = await register(req.body);
        const userObj = result.user.toObject();
        const { email } = userObj;

        res.status(201).json({
            message: "User registered successfully",
            user: email,
            token: result.token
        });
    } catch (error: any) {
        logger.error(error);
        const msg = error?.message || "Something went wrong";
        const status = msg.includes("exists") ? 409 : msg.includes("match") || msg.includes("required") ? 400 : 500;

        return res.status(status).json({ message: msg });
    }
};

export const loginController: RequestHandler = async (req, res) => {
    try {
        const result = await login(req.body);
        const userObj = result.user.toObject();
        const { email } = userObj;
        res.status(200).json({
            message: "User logged in successfully",
            user: email,
            token: result.token
        });
    } catch (error: any) {
        logger.error(error);
        const msg = error?.message || "Something went wrong";
        const status = msg.includes("exists") ? 409 : msg.includes("match") || msg.includes("required") ? 400 : 500;

        return res.status(status).json({ message: msg });
    }
};