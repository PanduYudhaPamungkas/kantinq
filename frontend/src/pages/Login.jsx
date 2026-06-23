import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../utils/api";
import logo from "../assets/logo.png";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("/users/login", {
                email,
                password,
            });
            const token = response.data.token || response.data.data?.token;

            if (!token) {
                throw new Error("Token tidak ditemukan dari balasan server.");
            }

            const payloadBase64 = token.split(".")[1];
            const decodedPayload = JSON.parse(atob(payloadBase64));
            const role = decodedPayload.role;

            localStorage.setItem("token", token);
            localStorage.setItem("role", role);
            localStorage.setItem("user_id", decodedPayload.id);

            localStorage.setItem(
                "user",
                JSON.stringify({
                    id: decodedPayload.id,
                    name: decodedPayload.name || "Pengguna",
                    email: email,
                }),
            );

            if (role === "buyer") {
                navigate("/buyer");
            } else if (role === "seller") {
                navigate("/seller");
            } else if (role === "admin") {
                navigate("/admin");
            } else {
                setError("Role tidak dikenali: " + role);
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    "Login gagal. Periksa koneksi Anda.",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5 col-lg-4">
                        <div className="card shadow-lg border-0 rounded-4 p-4">
                            <div className="card-body p-3">
                                <div className="text-center mb-4">
                                    <img
                                        src={logo}
                                        alt="Logo KantinQ"
                                        style={{
                                            width: "80px",
                                            height: "80px",
                                            objectFit: "contain",
                                        }}
                                    />
                                    <h2 className="text-primary fw-bold mb-1">
                                        KantinQ
                                    </h2>
                                    <h6 className="text-muted mt-3">
                                        Silakan Masuk ke Akun Anda
                                    </h6>
                                </div>

                                {error && (
                                    <div
                                        className="alert alert-danger border-0 rounded-3 text-center py-2 small"
                                        role="alert"
                                    >
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleLogin}>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold text-secondary small">
                                            Alamat Email
                                        </label>
                                        <input
                                            type="email"
                                            className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                            placeholder="nama@email.com"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold text-secondary small">
                                            Kata Sandi
                                        </label>
                                        <input
                                            type="password"
                                            className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) =>
                                                setPassword(e.target.value)
                                            }
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 fw-bold py-2 rounded-pill shadow-sm mb-4"
                                        disabled={loading}
                                    >
                                        {loading ? "Memproses..." : "Masuk"}
                                    </button>

                                    {/* LINK MENUJU REGISTER */}
                                    <div className="text-center mt-3 pt-3 border-top">
                                        <p className="text-muted small mb-0">
                                            Belum punya akun?{" "}
                                            <Link
                                                to="/register"
                                                className="text-primary fw-bold text-decoration-none"
                                            >
                                                Buat Akun
                                            </Link>
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
