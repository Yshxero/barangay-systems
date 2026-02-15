import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import passport from "passport";
import authRouter from "./modules/auth/auth.route";
import { AppError } from "./core/errors/AppError";
import { logger } from "./core/logger/Logger";
import httpLogger from "./core/logger/HttpLogger";

dotenv.config();

const app = express();
app.use(httpLogger);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);

app.use((err: any, req: any, res: any, next: any) => {
    logger.error(err.message);
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ message: err.message });
    }

    return res.status(500).json({ message: "Internal Server Error" });
});


export default app;
