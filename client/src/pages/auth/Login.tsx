import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { GoogleLogin } from "@react-oauth/google";

import authService from "../../features/auth/authService";

import { useAppDispatch } from "../../store/hooks";

import { setCredentials } from "../../features/auth/authSlice";

const Login = () => {

    const dispatch = useAppDispatch();

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        setLoading(true);

        setError("");

        try {

            const response = await authService.login({
                email,
                password
            });

            dispatch(setCredentials(response.data));

            navigate("/chat");

        } catch (error: any) {

            setError(
                error.response?.data?.message ||
                "Login failed"
            );

        } finally {

            setLoading(false);

        }

    };

    const handleGoogleSuccess = async (credentialResponse: {
        credential?: string;
    }) => {

        if (!credentialResponse.credential) {
            setError("Google authentication failed");
            return;
        }

        setLoading(true);

        setError("");

        try {

            const response = await authService.googleLogin(
                credentialResponse.credential
            );

            dispatch(setCredentials(response.data));

            navigate("/chat");

        } catch (error: any) {

            setError(
                error.response?.data?.message ||
                "Google login failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Welcome to Connect
                </h1>

                <p className="text-center text-gray-500 mb-8">
                    Sign in to continue your conversations.
                </p>

                {error && (
                    <p className="text-red-500 mb-4 text-center">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full border p-3 rounded-lg"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >

                        {loading ? "Signing in..." : "Sign In"}

                    </button>

                </form>

                <div className="flex items-center gap-3 my-6">

                    <div className="flex-1 h-px bg-gray-300"></div>

                    <span className="text-gray-500 text-sm">
                        OR
                    </span>

                    <div className="flex-1 h-px bg-gray-300"></div>

                </div>

                <div className="flex justify-center">

                    <GoogleLogin

                        onSuccess={handleGoogleSuccess}

                        onError={() => {
                            setError("Google Sign-In was unsuccessful");
                        }}

                    />

                </div>

                <p className="text-center mt-6 text-gray-600">

                    Don't have an account?

                    <Link
                        to="/register"
                        className="text-blue-600 ml-2 font-semibold"
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>

    );

};

export default Login;