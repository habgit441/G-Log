import dbConnect from "@/lib/db/connect";
import User from "@/lib/models/User";
import { hashPassword, comparePassword } from "@/lib/utils/crypto";
import { signToken } from "@/lib/utils/jwt";
import { User as UserType, AuthResponse } from "@/types";

export const authService = {
  async register(email: string, password: string, name: string): Promise<AuthResponse> {
    await dbConnect();

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error("User already exists");
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      name,
      role: "user",
    });

    const userResponse: UserType = {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    const token = signToken(userResponse);

    return {
      token,
      user: userResponse,
    };
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    await dbConnect();

    // Find user
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      throw new Error("Invalid credentials");
    }

    // Compare password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    const userResponse: UserType = {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    const token = signToken(userResponse);

    return {
      token,
      user: userResponse,
    };
  },

  async getUserById(userId: string): Promise<UserType> {
    await dbConnect();

    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    return {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  },
};
