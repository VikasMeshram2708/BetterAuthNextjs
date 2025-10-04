"use server";

import { auth } from "@/auth"; // server API
import { headers } from "next/headers";

// Schema types
export interface SignUpSchema {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
}

type SignInSchema = {
  email: string;
  password: string;
};

export async function SignUpServer(data: SignUpSchema): Promise<AuthResponse> {
  try {
    const response = await auth.api.signUpEmail({
      body: {
        name: data.name,
        email: data.email,
        password: data.password,
      },
    });

    // Type guard for error
    if ("error" in response && response.error) {
      return {
        success: false,
        message:
          typeof response.error === "object" &&
          response.error !== null &&
          "message" in response.error
            ? (response.error as { message?: string }).message ||
              "Failed to create account"
            : "Failed to create account",
      };
    }

    return { success: true, message: "Account created successfully" };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unexpected error";
    return { success: false, message: msg };
  }
}

export async function SignInServer(data: SignInSchema): Promise<AuthResponse> {
  try {
    const { email, password } = data;

    if (!email?.trim() || !password) {
      return {
        success: false,
        message: "Email and password are required",
      };
    }

    // Better Auth sign in
    const response = await auth.api.signInEmail({
      body: {
        email,
        password,
        callbackURL: "/dashboard",
      },
      headers: await headers(),
    });

    if (!response || !response.token) {
      return {
        success: false,
        message: "Invalid email or password",
      };
    }

    return {
      success: true,
      message: "Signed in successfully",
    };
  } catch (error) {
    console.error("SignIn error:", error);

    return {
      success: false,
      message: "Invalid email or password",
    };
  }
}
