import mongoose, { Schema, model, type Document } from "mongoose";

export interface Auth extends Document {
    username: string;
    email: string;
    password: string;
}

const authSchema = new Schema<Auth>({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    }
},
    { timestamps: true }
);

export const AuthModel = mongoose.models.Auth || model<Auth>("Auth", authSchema);