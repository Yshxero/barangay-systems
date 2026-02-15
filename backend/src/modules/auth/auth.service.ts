import { AuthModel } from "./auth.model";
import { signToken } from "../../config/jwt";
import { comparePassword } from "../../shared/crypto/compare";
import { hashPassword } from "../../shared/crypto/hash";
import { ConflictError } from "../../core/errors/ConflictError";
import { BadRequestError } from "../../core/errors/BadRequestError";
import { UnauthorizedError } from "../../core/errors/UnauthorizedError";

export const register = async (userData: any) => {
    const { username, email, password, confirmPassword } = userData;
    if (password !== confirmPassword) {
        throw new BadRequestError("Passwords do not match");
    }
    if (await AuthModel.findOne({ username: username })) {
        throw new ConflictError("Username already exists");
    }
    if (await AuthModel.findOne({ email: email })) {
        throw new ConflictError("Email already exists");
    }
    const user = await AuthModel.create({
        username: username,
        email: email,
        password: await hashPassword(password)
    });
    const token = signToken({ id: user._id });
    return { user, token };
};

export const login = async (userData: any) => {
    const { email, password } = userData;
    const user = await AuthModel.findOne({ email: email }).select("+password");
    if (!user) {
        throw new ConflictError("User not found");
    }
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
        throw new UnauthorizedError("Invalid password");
    }
    const token = signToken({ id: user._id });
    return { user, token };
};


