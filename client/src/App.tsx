import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";

import Register from "./pages/auth/Register";

import ProtectedRoute from "./components/auth/ProtectedRoute";

const App = () => {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route element={<ProtectedRoute />}>

                    <Route
                        path="/chat"
                        element={
                            <div>
                                <h1>Welcome to Connect Chat!</h1>
                            </div>
                        }
                    />

                </Route>

            </Routes>

        </BrowserRouter>

    );

};

export default App;