import jwt, { JwtPayload } from "jsonwebtoken";

interface TokenUser extends JwtPayload {
  _id: string;
  email: string;
  role: string;
}

const secret = process.env.JWT_SECRET as string;

if (!secret) {
  throw new Error("JWT_SECRET is missing in environment variables");
}

export function signToken(user: TokenUser): string {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
      role: user.role,
    },
    secret,
    {
      expiresIn: process.env.JWT_EXPIRE || "7d",
    }
  );
}

export function verifyToken(token: string): TokenUser | null {
  try {
    const decoded = jwt.verify(token, secret) as TokenUser;
    return decoded;
  } catch (error) {
    console.error("JWT Verification Error:", error);
    return null;
  }
}

export function extractToken(authHeader?: string): string | null {
  if (!authHeader) return null;

  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return null;
  }

  return parts[1];
}