import api from "../../../api/axios";
import type { LoginRequest, LoginResponse } from "../types/auth.types";

export const loginUser = async (
    payload: LoginRequest
): Promise<LoginResponse> => {
    const response = await api.post("/auth/login", payload)
    return response.data;
}