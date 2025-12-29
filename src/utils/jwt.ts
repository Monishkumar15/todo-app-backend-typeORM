import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const generateToken = (userId: number): string => {
  return jwt.sign(
    { userId },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, env.JWT_SECRET) as { userId: number };
};




// export const getUserIdFromToken = (req: any): number | null => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return null;
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, env.JWT_SECRET) as { userId: number };
//     return decoded.userId;
//   } catch {
//     return null;
//   }
// };
