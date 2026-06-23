import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DashboardAdmin() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("overview");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loadingSubmit, setLoadingSubmit] = useState(false);

    const [userName, setUserName] = useState("");
    const [userId, setUserId] = useState(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    useEffect(() => {
        const storedUserId = localStorage.getItem("user_id");
        if (storedUserId) setUserId(storedUserId);

        const userData = localStorage.getItem("user");
        if (userData) {
            const parsedUser = JSON.parse(userData);
            if (parsedUser.name) setUserName(parsedUser.name);
        }

        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await api.get("/users");
            const dataUsers = response.data.data || response.data;
            setUsers(dataUsers);
        } catch (error) {
            console.error("Gagal mengambil data pengguna:", error);
            if (
                error.response?.status === 401 ||
                error.response?.status === 403
            ) {
                alert("Sesi Admin berakhir atau akses ditolak.");
                handleLogout();
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const handleRegisterSeller = async (e) => {
        e.preventDefault();
        setLoadingSubmit(true);

        const payload = {
            name,
            email,
            password,
            role: "seller",
        };

        try {
            await api.post("/users/register-seller", payload);
            alert("Penjual baru berhasil didaftarkan!");

            setName("");
            setEmail("");
            setPassword("");

            fetchUsers();
            setActiveTab("users");
        } catch (error) {
            console.error("Gagal mendaftarkan penjual:", error);
            if (error.response?.status === 422) {
                alert(
                    "Validasi Gagal:\n" +
                        JSON.stringify(error.response.data.errors, null, 2),
                );
            } else {
                alert(
                    error.response?.data?.message ||
                        "Terjadi kesalahan saat registrasi.",
                );
            }
        } finally {
            setLoadingSubmit(false);
        }
    };

    const totalBuyers = users.filter((u) => u.role === "buyer").length;
    const totalSellers = users.filter((u) => u.role === "seller").length;
    const totalAdmin = users.filter((u) => u.role === "admin").length;

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div className="text-center">
                    <div
                        className="spinner-border text-primary mb-3"
                        role="status"
                        style={{ width: "3rem", height: "3rem" }}
                    ></div>
                    <h4 className="fw-bold text-primary">
                        Memuat Panel Admin...
                    </h4>
                </div>
            </div>
        );
    }

    const profileDropdown = (
        <div className="dropdown position-relative">
            <button
                className="btn btn-light btn-sm fw-bold d-flex align-items-center shadow-sm rounded-pill px-3 py-1 border"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
                <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Profile Avatar"
                    className="rounded-circle"
                    style={{
                        width: "24px",
                        height: "24px",
                        objectFit: "cover",
                    }}
                />
                {userName}
            </button>

            {isDropdownOpen && (
                <ul
                    className="dropdown-menu dropdown-menu-end shadow border-0 mt-2 rounded-3 show position-absolute"
                    style={{ right: 0, top: "100%", zIndex: 1050 }}
                >
                    <li>
                        <button
                            className="dropdown-item fw-medium py-2"
                            onClick={() => {
                                if (userId) {
                                    navigate(`/users/${userId}`);
                                } else {
                                    alert(
                                        "ID pengguna tidak ditemukan. Silakan Logout dan Login kembali.",
                                    );
                                }
                            }}
                        >
                            👤 Profil Admin
                        </button>
                    </li>
                    <li>
                        <hr className="dropdown-divider" />
                    </li>
                    <li>
                        <button
                            className="dropdown-item text-danger fw-bold py-2"
                            onClick={handleLogout}
                        >
                            🚪 Keluar Akses
                        </button>
                    </li>
                </ul>
            )}

            {isDropdownOpen && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100"
                    style={{ zIndex: 1040 }}
                    onClick={() => setIsDropdownOpen(false)}
                ></div>
            )}
        </div>
    );

    return (
        <div className="bg-light min-vh-100 d-flex flex-column">
            {/* NAVBAR ADMIN */}
            <Navbar
                title="KantinQ - Panel Admin"
                rightContent={profileDropdown}
            />

            {/* KONTEN UTAMA */}
            <div className="container-fluid mt-4 px-4 flex-grow-1 mb-5">
                <div className="row">
                    {/* SIDEBAR */}
                    <div className="col-md-3 mb-4">
                        <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                            <div className="card-body p-3">
                                <div className="list-group list-group-flush gap-2">
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 ${activeTab === "overview" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() => setActiveTab("overview")}
                                    >
                                        📊 Ringkasan Sistem
                                    </button>
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 ${activeTab === "users" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() => setActiveTab("users")}
                                    >
                                        👥 Daftar Semua Pengguna
                                    </button>
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 ${activeTab === "register" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() => setActiveTab("register")}
                                    >
                                        🏪 Registrasi Penjual Baru
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* KOLOM KANAN */}
                    <div className="col-md-9">
                        {/* TAB 1: OVERVIEW */}
                        {activeTab === "overview" && (
                            <div>
                                <h3 className="fw-bold mb-4 text-dark">
                                    Ringkasan Sistem KantinQ
                                </h3>
                                <div className="row">
                                    <div className="col-md-4 mb-4">
                                        <div className="card bg-primary text-white shadow-sm border-0 rounded-4 h-100 p-4">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fw-normal mb-1 opacity-75">
                                                        Total Pembeli
                                                    </h6>
                                                    <h2 className="fw-bold mb-0 display-5">
                                                        {totalBuyers}
                                                    </h2>
                                                </div>
                                                <div className="fs-1 opacity-50">
                                                    👤
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4 mb-4">
                                        <div className="card bg-success text-white shadow-sm border-0 rounded-4 h-100 p-4">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fw-normal mb-1 opacity-75">
                                                        Total Penjual
                                                    </h6>
                                                    <h2 className="fw-bold mb-0 display-5">
                                                        {totalSellers}
                                                    </h2>
                                                </div>
                                                <div className="fs-1 opacity-50">
                                                    🏪
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4 mb-4">
                                        {/* Menggunakan warna info untuk membedakan admin dari pembeli/penjual */}
                                        <div className="card bg-info text-dark shadow-sm border-0 rounded-4 h-100 p-4">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fw-normal mb-1 opacity-75">
                                                        Total Admin
                                                    </h6>
                                                    <h2 className="fw-bold mb-0 display-5">
                                                        {totalAdmin}
                                                    </h2>
                                                </div>
                                                <div className="fs-1 opacity-50">
                                                    🛡️
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 2: DAFTAR USERS */}
                        {activeTab === "users" && (
                            <div className="card shadow-sm border-0 p-4 rounded-4">
                                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                                    <h3 className="fw-bold mb-0 text-dark">
                                        Manajemen Pengguna
                                    </h3>
                                    <button
                                        className="btn btn-primary fw-bold px-4 rounded-pill shadow-sm"
                                        onClick={fetchUsers}
                                    >
                                        Refresh Data
                                    </button>
                                </div>

                                <div className="table-responsive bg-white border rounded-4 shadow-sm p-0">
                                    <table className="table table-hover align-middle mb-0 border-0">
                                        <thead className="table-light">
                                            <tr>
                                                <th className="py-3 px-4 border-0">
                                                    ID
                                                </th>
                                                <th className="py-3 px-4 border-0">
                                                    Nama Pengguna
                                                </th>
                                                <th className="py-3 px-4 border-0">
                                                    Email
                                                </th>
                                                <th className="py-3 px-4 border-0">
                                                    Peran (Role)
                                                </th>
                                                <th className="py-3 px-4 text-center border-0">
                                                    Status
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.length > 0 ? (
                                                users.map((user) => (
                                                    <tr key={user.id}>
                                                        <td className="fw-semibold px-4 py-3 border-bottom-0 text-muted">
                                                            #{user.id}
                                                        </td>
                                                        <td className="fw-bold text-dark px-4 py-3 border-bottom-0">
                                                            {user.name}
                                                        </td>
                                                        <td className="text-secondary px-4 py-3 border-bottom-0">
                                                            {user.email}
                                                        </td>
                                                        <td className="px-4 py-3 border-bottom-0">
                                                            {user.role ===
                                                                "admin" && (
                                                                <span className="badge bg-danger rounded-pill px-3 py-2 shadow-sm">
                                                                    Administrator
                                                                </span>
                                                            )}
                                                            {user.role ===
                                                                "seller" && (
                                                                <span className="badge bg-success rounded-pill px-3 py-2 shadow-sm">
                                                                    Penjual
                                                                </span>
                                                            )}
                                                            {user.role ===
                                                                "buyer" && (
                                                                <span className="badge bg-primary rounded-pill px-3 py-2 shadow-sm">
                                                                    Pembeli
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="text-center px-4 py-3 border-bottom-0">
                                                            <span className="badge bg-light text-success border border-success px-3 py-2 rounded-pill">
                                                                Aktif
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan="5"
                                                        className="text-center text-muted py-5 border-0"
                                                    >
                                                        <span className="fs-2 d-block mb-2">
                                                            📭
                                                        </span>
                                                        Belum ada data pengguna
                                                        yang terdaftar.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* TAB 3: REGISTRASI PENJUAL */}
                        {activeTab === "register" && (
                            <div className="card shadow-sm border-0 p-4 rounded-4">
                                <h3 className="fw-bold mb-4 text-dark border-bottom pb-3">
                                    Daftarkan Lapak Warung Baru
                                </h3>

                                <div className="row">
                                    <div className="col-lg-8">
                                        <div className="alert alert-primary bg-dark bg-opacity-10 border-0 shadow-sm mb-4 rounded-3 text-dark">
                                            <small className="d-flex align-items-center">
                                                <span className="fs-4 me-3">
                                                    💡
                                                </span>
                                                <span>
                                                    <strong>
                                                        Informasi Sistem:
                                                    </strong>{" "}
                                                    Akun pembeli mendaftar
                                                    sendiri lewat halaman
                                                    Register. Namun, akun
                                                    penjual hanya bisa dibuat
                                                    secara eksklusif oleh Admin
                                                    melalui form ini untuk
                                                    menjaga keamanan lapak.
                                                </span>
                                            </small>
                                        </div>

                                        <form onSubmit={handleRegisterSeller}>
                                            <div className="mb-4">
                                                <label className="form-label fw-semibold text-secondary">
                                                    Nama Pemilik Warung / Toko
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                                    value={name}
                                                    onChange={(e) =>
                                                        setName(e.target.value)
                                                    }
                                                    placeholder="Contoh: Warung Ibu Siti"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label className="form-label fw-semibold text-secondary">
                                                    Email Login Lapak
                                                </label>
                                                <input
                                                    type="email"
                                                    className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                                    value={email}
                                                    onChange={(e) =>
                                                        setEmail(e.target.value)
                                                    }
                                                    placeholder="Contoh: siti@kantinq.com"
                                                    required
                                                />
                                            </div>
                                            <div className="mb-5">
                                                <label className="form-label fw-semibold text-secondary">
                                                    Password Sementara
                                                </label>
                                                <input
                                                    type="password"
                                                    className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                                    value={password}
                                                    onChange={(e) =>
                                                        setPassword(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Minimal 8 karakter"
                                                    required
                                                    minLength="8"
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                className="btn btn-primary w-100 fw-bold py-3 rounded-pill shadow-sm fs-5"
                                                disabled={loadingSubmit}
                                            >
                                                {loadingSubmit
                                                    ? "Mendaftarkan Penjual..."
                                                    : "Buat Akun Penjual"}
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* FOOTER */}
            <Footer />
        </div>
    );
}
