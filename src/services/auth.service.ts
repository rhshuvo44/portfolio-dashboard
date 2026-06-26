
import { mockDelay } from "../lib/mock-utils";
import { generateAvatarPlaceholder } from "../lib/placeholder";
import {
  AdminUser,
  LoginCredentials,
  LoginResponse,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from "../types";



/**
 * Auth service - MOCK IMPLEMENTATION.
 *
 * To connect a real backend, replace each function body with a call
 * through `apiClient` from "@/lib/api-client", e.g.:
 *
 *   export async function login(credentials: LoginCredentials) {
 *     const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
 *       "/auth/login",
 *       credentials
 *     );
 *     return data.data;
 *   }
 *
 * The function signatures and return shapes already match what the
 * real backend's /api/v1/auth endpoints return, so no other code
 * should need to change.
 */

const MOCK_ADMIN: AdminUser = {
  id: "user_1",
  name: "Ripon Hossain Shuvo",
  email: "admin@ripon.dev.cv",
  role: "superadmin",
  avatarUrl: generateAvatarPlaceholder("Ripon Hossain Shuvo", 300),
};

const MOCK_PASSWORD = "ChangeMe@123";

export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  await mockDelay(600);

  if (
    credentials.email.toLowerCase() !== MOCK_ADMIN.email.toLowerCase() ||
    credentials.password !== MOCK_PASSWORD
  ) {
    throw new Error("Invalid email or password.");
  }

  return {
    user: MOCK_ADMIN,
    accessToken: `mock_access_token_${Date.now()}`,
    refreshToken: `mock_refresh_token_${Date.now()}`,
  };
}

export async function logout(): Promise<void> {
  await mockDelay(200);
}

export async function getCurrentUser(): Promise<AdminUser> {
  await mockDelay(300);
  return MOCK_ADMIN;
}

export async function forgotPassword(payload: ForgotPasswordPayload): Promise<{ message: string }> {
  await mockDelay(600);
  return {
    message: `If an account exists for ${payload.email}, a reset link has been sent.`,
  };
}

export async function resetPassword(payload: ResetPasswordPayload): Promise<{ message: string }> {
  await mockDelay(600);
  if (!payload.token) {
    throw new Error("Reset token is invalid or has expired.");
  }
  return { message: "Password has been reset successfully." };
}
