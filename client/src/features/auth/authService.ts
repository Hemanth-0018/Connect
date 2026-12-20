import api from "../../services/api";

import type {
    AuthResponse,
    LoginCredentials,
    RegisterCredentials
} from "./authTypes";

const authService = {

    async register(
        credentials: RegisterCredentials
    ): Promise<AuthResponse> {

        const response = await api.post<AuthResponse>(
            "/auth/register",
            credentials
        );

        return response.data;
    },

    async login(
        credentials: LoginCredentials
    ): Promise<AuthResponse> {

        const response = await api.post<AuthResponse>(
            "/auth/login",
            credentials
        );

        return response.data;
    },

    async googleLogin(
        idToken: string
    ): Promise<AuthResponse> {

        const response = await api.post<AuthResponse>(
            "/auth/google",
            { idToken }
        );

        return response.data;
    }

};

export default authService;