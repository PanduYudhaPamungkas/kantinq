import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../utils/api";
import logo from "../assets/logo.png";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const payload = {
                name,
                email,
                password,
                role: "buyer",
            };

            await api.post("/users/register", payload);

            alert(
                "Pendaftaran berhasil! Silakan login menggunakan akun baru Anda.",
            );
            navigate("/login");
        } catch (err) {
            console.error("Gagal register:", err);
            if (err.response?.status === 422) {
                setError("Data tidak valid. Email mungkin sudah terdaftar.");
            } else {
                setError(
                    err.response?.data?.message ||
                        "Pendaftaran gagal. Periksa koneksi Anda.",
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center py-5">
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
                                    <h3 className="text-dark fw-bold mb-1">
                                        Buat Akun Baru
                                    </h3>
                                    <h6 className="text-muted small mt-4">
                                        Bergabunglah dan mulai pesan makananmu
                                        di KantinQ!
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

                                <form onSubmit={handleRegister}>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold text-secondary small">
                                            Nama Lengkap
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                            placeholder="Contoh: Budi Santoso"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                            required
                                        />
                                    </div>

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
                                            placeholder="Minimal 8 karakter"
                                            value={password}
                                            onChange={(e) =>
                                                setPassword(e.target.value)
                                            }
                                            minLength="8"
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 fw-bold py-2 rounded-pill shadow-sm mb-4"
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Memproses..."
                                            : "Daftar Sekarang"}
                                    </button>

                                    <div className="text-center mt-3 pt-3 border-top">
                                        <p className="text-muted small mb-0">
                                            Sudah punya akun?{" "}
                                            <Link
                                                to="/login"
                                                className="text-primary fw-bold text-decoration-none"
                                            >
                                                Masuk di sini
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
