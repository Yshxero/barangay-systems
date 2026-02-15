import { AuthModel } from "./auth.model";
import { signToken } from "../../config/jwt";
import { comparePassword } from "../../shared/crypto/compare";
import { hashPassword } from "../../shared/crypto/hash";

export const register = async (userData: any) => {
    const { username, email, password, confirmPassword } = userData;
    if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
    }
    if (await AuthModel.findOne({ username: username })) {
        throw new Error("Username already exists");
    }
    if (await AuthModel.findOne({ email: email })) {
        throw new Error("Email already exists");
    }
    const user = await AuthModel.create({ username: username, email: email, password: hashPassword(password) });
    const token = signToken({ id: user._id });
    return { user, token };
};

export const login = async (userData: any) => {
    const { username, password } = userData;
    const user = await AuthModel.findOne({ username: username });
    if (!user) {
        throw new Error("User not found");
    }
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
        throw new Error("Invalid password");
    }
    const token = signToken({ id: user._id });
    return { user, token };
};


