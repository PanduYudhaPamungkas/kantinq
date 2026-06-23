import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Profile() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);

    const [profile, setProfile] = useState(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const storedUserId = localStorage.getItem("user_id");

            if (!storedUserId) {
                navigate("/login");
                return;
            }

            const response = await api.get(`/users/${storedUserId}`);
            const data = response.data.data;

            setProfile(data);

            setName(data.name || "");
            setEmail(data.email || "");
        } catch (error) {
            console.error("Gagal mengambil data profil:", error);
            if (
                error.response?.status === 401 ||
                error.response?.status === 403
            ) {
                alert("Sesi Anda telah berakhir. Silakan login kembali.");
                handleLogout();
            }
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setIsUpdating(true);

        try {
            const storedUserId = localStorage.getItem("user_id");

            const payload = {
                name: name,
                email: email,
            };

            if (oldPassword && newPassword) {
                payload.old_password = oldPassword;
                payload.new_password = newPassword;
            } else if (
                (oldPassword && !newPassword) ||
                (!oldPassword && newPassword)
            ) {
                alert(
                    "Untuk mengganti kata sandi, mohon isi baik Kata Sandi Lama maupun Kata Sandi Baru!",
                );
                setIsUpdating(false);
                return;
            }

            await api.put(`/users/${storedUserId}`, payload);

            alert("Profil berhasil diperbarui!");

            setOldPassword("");
            setNewPassword("");

            fetchProfile();
        } catch (error) {
            console.error("Gagal memperbarui profil:", error);
            alert(
                error.response?.data?.message ||
                    "Terjadi kesalahan saat memperbarui profil.",
            );
        } finally {
            setIsUpdating(false);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const handleBackToDashboard = () => {
        if (!profile) return;
        if (profile.role === "buyer") navigate("/buyer");
        else if (profile.role === "seller") navigate("/seller");
        else if (profile.role === "admin") navigate("/admin");
        else navigate("/login");
    };

    const formatRoleName = (role) => {
        switch (role) {
            case "buyer":
                return "Pembeli";
            case "seller":
                return "Penjual / Pemilik Kantin";
            case "admin":
                return "Administrator";
            default:
                return "Pengguna";
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div
                    className="spinner-border text-primary"
                    role="status"
                    style={{ width: "3rem", height: "3rem" }}
                ></div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
                <h4 className="fw-bold text-danger mb-3">
                    Data Profil Tidak Ditemukan
                </h4>
                <button
                    className="btn btn-primary rounded-pill px-4"
                    onClick={() => navigate("/login")}
                >
                    Kembali ke Login
                </button>
            </div>
        );
    }

    const initial = profile.name ? profile.name.charAt(0).toUpperCase() : "U";

    const rightNavContent = (
        <button
            className="btn btn-danger btn-sm fw-bold rounded-pill px-4 shadow-sm"
            onClick={handleLogout}
        >
            🚪 Keluar
        </button>
    );

    return (
        <div className="bg-light min-vh-100 d-flex flex-column">
            <Navbar
                title="KantinQ - Pengaturan Akun"
                rightContent={rightNavContent}
            />

            <div className="container mt-4 mb-5 flex-grow-1 d-flex justify-content-center">
                <div className="col-md-8 col-lg-6">
                    <button
                        className="btn btn-sm btn-outline-secondary fw-semibold rounded-pill px-4 mb-4 shadow-sm bg-white"
                        onClick={handleBackToDashboard}
                    >
                        &larr; Kembali ke Dasbor
                    </button>

                    <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                        <div
                            className="bg-primary bg-opacity-25"
                            style={{ height: "100px" }}
                        ></div>

                        <div className="card-body px-4 pb-5">
                            {/* Avatar Header */}
                            <div className="text-center mb-4">
                                <div
                                    className="bg-primary text-white d-flex justify-content-center align-items-center rounded-circle mx-auto shadow border border-white border-4"
                                    style={{
                                        width: "90px",
                                        height: "90px",
                                        fontSize: "36px",
                                        fontWeight: "bold",
                                        marginTop: "-55px",
                                        marginBottom: "15px",
                                    }}
                                >
                                    {initial}
                                </div>
                                <span className="badge bg-primary px-3 py-2 rounded-pill fs-6 shadow-sm">
                                    {formatRoleName(profile.role)}
                                </span>
                            </div>

                            {/* FORM EDIT PROFIL */}
                            <form onSubmit={handleUpdateProfile}>
                                <h5 className="fw-bold text-dark mb-3 border-bottom pb-2">
                                    Data Pribadi
                                </h5>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold text-secondary small">
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary small">
                                        Email Terdaftar
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <h5 className="fw-bold text-dark mb-3 mt-5 border-bottom pb-2">
                                    Ubah Kata Sandi{" "}
                                    <span className="text-muted small fw-normal">
                                        (Opsional)
                                    </span>
                                </h5>
                                <div className="alert alert-secondary border-0 rounded-3 small py-2 mb-3">
                                    Kosongkan bagian ini jika Anda tidak ingin
                                    mengubah kata sandi.
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold text-secondary small">
                                        Kata Sandi Lama
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                        placeholder="Masukkan sandi saat ini"
                                        value={oldPassword}
                                        onChange={(e) =>
                                            setOldPassword(e.target.value)
                                        }
                                    />
                                </div>

                                <div className="mb-5">
                                    <label className="form-label fw-semibold text-secondary small">
                                        Kata Sandi Baru
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                        placeholder="Minimal 6 karakter"
                                        value={newPassword}
                                        onChange={(e) =>
                                            setNewPassword(e.target.value)
                                        }
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 fw-bold py-3 rounded-pill shadow-sm fs-6"
                                    disabled={isUpdating}
                                >
                                    {isUpdating
                                        ? "Menyimpan Perubahan..."
                                        : "Simpan Perubahan"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
