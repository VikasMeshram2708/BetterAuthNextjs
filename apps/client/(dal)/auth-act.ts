"use server";

import prisma from "@/utils/prisma-instance";
import bcrypt from "bcryptjs";

type SignUpSchema = {
  name: string;
  email: string;
  password: string;
};
export async function SignUp(data: SignUpSchema) {
  try {
    const { name, email, password } = data;

    if (!name || !email || !password) {
      return {
        success: false,
        message: "All fields are required",
      };
    }
    const dbUser = await prisma.user.findUnique({
      where: {
        email: email as string,
      },
    });
    if (dbUser) {
      return {
        success: false,
        message: "User already exists",
      };
    }
    // hash the password
    const hashedPass = await bcrypt.hash(password as string, 10);
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPass,
      },
    });
    return {
      success: true,
      message: "User created successfully",
    };
  } catch (error) {
    console.error("error", error);
    return {
      success: false,
      message: "Internal server error",
    };
  }
}
