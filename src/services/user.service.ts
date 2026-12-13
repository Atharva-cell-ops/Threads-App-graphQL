import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import jwt from "jsonwebtoken";
import { prismaClient } from "../lib/db.js";

export interface createuserpayload {
    firstName: string;
    lastName?: string;
    email: string;
    password: string;
}

export interface getUsertokenpayload{
    email: string;
    password: string;
}

class userservice {
    public static createuser(payload: createuserpayload) {
        const { firstName, lastName, email, password } = payload;
        const salt = randomBytes(16).toString("hex");
        const hashedPassword = scryptSync(password, salt, 64).toString("hex");

        return prismaClient.user.create({
            data: {
                firstName,
                lastName: lastName ?? null,
                email,
                password: hashedPassword,
                salt,
            },
        });
    }

    public static getuserbyId(id: string) {
        return prismaClient.user.findUnique({ where: { id } });
    }

    private static getUserByEmail(email: string){
        return prismaClient.user.findUnique({where: {email}})
    }

    public static async getUsertoken(payload: getUsertokenpayload) {
        const { email, password } = payload;
        const user = await userservice.getUserByEmail(email);

        if (!user) {
            throw new Error("User not found");
        }

        const hashedInput = scryptSync(password, user.salt, 64);
        const storedHash = Buffer.from(user.password, "hex");

        if (
            hashedInput.length !== storedHash.length ||
            !timingSafeEqual(hashedInput, storedHash)
        ) {
            throw new Error("Invalid password");
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }

        const token = jwt.sign({ id: user.id, email: user.email }, secret, {
            expiresIn: "7d",
        });

        return token;
    }
}

export default userservice;