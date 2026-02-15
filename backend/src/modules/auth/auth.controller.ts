import { register, login } from "./auth.service";
import { RequestHandler } from "express";

export const registerController: RequestHandler = async (req, res) => {
    try {
        const user = await register(req.body);
        res.status(201).json({ message: "User registered successfully", user });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const loginController: RequestHandler = async (req, res) => {
    try {
        const user = await login(req.body);
        res.status(200).json({ message: "User logged in successfully", user });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};