import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function EditMenu() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [loadingData, setLoadingData] = useState(true);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const [modifierGroups, setModifierGroups] = useState([]);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [basePrice, setBasePrice] = useState("");
    const [isAvailable, setIsAvailable] = useState(true);
    const [selectedModifiers, setSelectedModifiers] = useState([]);

    const [userName, setUserName] = useState("Toko Saya");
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

        fetchMenuData();
        fetchModifierGroups();
    }, [id]);

    const fetchMenuData = async () => {
        try {
            const response = await api.get(`/api/seller/menus/${id}`);
            const menuData = response.data.data || response.data;

            setName(menuData.name);
            setDescription(menuData.description || "");
            setBasePrice(menuData.base_price);
            setIsAvailable(
                menuData.is_available === 1 || menuData.is_available === true,
            );

            if (menuData.modifier_groups) {
                const existingModifierIds = menuData.modifier_groups.map(
                    (mg) => mg.id,
                );
                setSelectedModifiers(existingModifierIds);
            }
        } catch (error) {
            console.error("Gagal menarik data menu:", error);
            const status = error.response?.status;
            const message = error.response?.data?.message || error.message;

            alert(`API Gagal! Code: ${status}\nPesan: ${message}`);
            navigate("/seller");
        } finally {
            setLoadingData(false);
        }
    };

    const fetchModifierGroups = async () => {
        try {
            const response = await api.get("/api/seller/modifiers");
            const dataGroups = response.data.data || response.data;
            setModifierGroups(dataGroups);
        } catch (error) {
            console.error("Gagal mengambil data grup opsi:", error);
        }
    };

    const handleToggleModifier = (groupId) => {
        setSelectedModifiers((prev) =>
            prev.includes(groupId)
                ? prev.filter((modId) => modId !== groupId)
                : [...prev, groupId],
        );
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoadingSubmit(true);

        const payload = {
            name,
            description: description || null,
            base_price: parseInt(basePrice),
            is_available: isAvailable,
            modifier_group_ids: selectedModifiers,
        };

        try {
            await api.put(`/api/seller/menus/${id}`, payload);
            alert("Menu berhasil diperbarui!");
            navigate("/seller");
        } catch (error) {
            console.error("Gagal update menu:", error);
            if (error.response?.status === 422) {
                alert(
                    "Validasi Gagal:\n" +
                        JSON.stringify(error.response.data.errors, null, 2),
                );
            } else {
                alert(
                    error.response?.data?.message ||
                        "Terjadi kesalahan saat mengupdate data.",
                );
            }
        } finally {
            setLoadingSubmit(false);
        }
    };

    if (loadingData) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div className="text-center">
                    <div
                        className="spinner-border text-primary mb-3"
                        role="status"
                        style={{ width: "3rem", height: "3rem" }}
                    ></div>
                    <h4 className="fw-bold text-primary">
                        Menarik Data Menu...
                    </h4>
                </div>
            </div>
        );
    }

    const rightNavContent = (
        <div className="d-flex align-items-center gap-3">
            <button
                className="btn btn-outline-light btn-sm fw-semibold rounded-pill px-3"
                onClick={() => navigate("/seller")}
            >
                &larr; Batal
            </button>

            <div className="dropdown position-relative">
                <button
                    className="btn btn-light btn-sm fw-bold d-flex align-items-center shadow-sm rounded-pill px-3 py-1 border"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        alt="Profile Avatar"
                        className="rounded-circle me-2"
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
                                👤 Profil Warung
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
                                🚪 Keluar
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
        </div>
    );

    return (
        <div className="bg-light min-vh-100 d-flex flex-column">
            {/* NAVBAR */}
            <Navbar
                title="KantinQ - Kelola Menu"
                rightContent={rightNavContent}
            />

            {/* KONTEN UTAMA */}
            <div className="container mt-4 mb-5 flex-grow-1">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="card shadow-sm border-0 rounded-4 p-4">
                            <h4 className="fw-bold text-dark mb-4 border-bottom pb-3">
                                Edit Menu: {name}
                            </h4>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">
                                        Nama Menu
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                        placeholder="Contoh: Ayam Geprek Spesial"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">
                                        Harga Dasar (Rp)
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-0 fw-bold text-muted rounded-start-3">
                                            Rp
                                        </span>
                                        <input
                                            type="number"
                                            className="form-control bg-light border-0 px-3 py-2 rounded-end-3"
                                            min="0"
                                            value={basePrice}
                                            onChange={(e) =>
                                                setBasePrice(e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">
                                        Deskripsi (Opsional)
                                    </label>
                                    <textarea
                                        className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                        rows="3"
                                        placeholder="Jelaskan detail menu ini..."
                                        value={description}
                                        onChange={(e) =>
                                            setDescription(e.target.value)
                                        }
                                    ></textarea>
                                </div>

                                <div className="form-check form-switch mb-4 bg-light p-3 rounded-3 d-flex align-items-center gap-2">
                                    <input
                                        className="form-check-input ms-0 mt-0"
                                        style={{
                                            width: "2.5em",
                                            height: "1.25em",
                                            cursor: "pointer",
                                        }}
                                        type="checkbox"
                                        id="flexSwitchCheckChecked"
                                        checked={isAvailable}
                                        onChange={(e) =>
                                            setIsAvailable(e.target.checked)
                                        }
                                    />
                                    <label
                                        className="form-check-label fw-semibold ms-2"
                                        htmlFor="flexSwitchCheckChecked"
                                        style={{ cursor: "pointer" }}
                                    >
                                        Status:{" "}
                                        <span
                                            className={
                                                isAvailable
                                                    ? "text-success"
                                                    : "text-danger"
                                            }
                                        >
                                            {isAvailable
                                                ? "Tersedia (Bisa Dipesan)"
                                                : "Habis"}
                                        </span>
                                    </label>
                                </div>

                                <h5 className="fw-bold mb-3 mt-5 text-dark border-top pt-4">
                                    Ubah Opsi Tambahan (Modifier)
                                </h5>
                                <p className="text-muted small mb-4">
                                    Centang grup opsi di bawah ini jika menu ini
                                    memerlukan pilihan tambahan (seperti level
                                    pedas atau ekstra topping).
                                </p>

                                {modifierGroups.length === 0 ? (
                                    <div className="alert alert-secondary border-0 rounded-3 text-dark">
                                        Anda belum memiliki Master Data Grup
                                        Opsi.
                                    </div>
                                ) : (
                                    <div className="row">
                                        {modifierGroups.map((group) => {
                                            const isSelected =
                                                selectedModifiers.includes(
                                                    group.id,
                                                );
                                            return (
                                                <div
                                                    className="col-md-6 mb-3"
                                                    key={group.id}
                                                >
                                                    <div
                                                        className={`card border-0 shadow-sm rounded-3 h-100 ${isSelected ? "bg-primary bg-opacity-10" : "bg-white"}`}
                                                        style={{
                                                            transition: "0.2s",
                                                        }}
                                                    >
                                                        <div className="card-body p-3">
                                                            <div className="form-check d-flex align-items-center">
                                                                <input
                                                                    className="form-check-input me-3 mt-0"
                                                                    style={{
                                                                        width: "1.2em",
                                                                        height: "1.2em",
                                                                        cursor: "pointer",
                                                                    }}
                                                                    type="checkbox"
                                                                    id={`edit-mod-${group.id}`}
                                                                    checked={
                                                                        isSelected
                                                                    }
                                                                    onChange={() =>
                                                                        handleToggleModifier(
                                                                            group.id,
                                                                        )
                                                                    }
                                                                />
                                                                <label
                                                                    className="form-check-label w-100"
                                                                    htmlFor={`edit-mod-${group.id}`}
                                                                    style={{
                                                                        cursor: "pointer",
                                                                    }}
                                                                >
                                                                    <div className="fw-bold text-dark">
                                                                        {
                                                                            group.name
                                                                        }
                                                                    </div>
                                                                    <div className="text-muted small mt-1">
                                                                        Sifat:{" "}
                                                                        {group.is_required ? (
                                                                            <span className="text-danger fw-semibold">
                                                                                Wajib
                                                                            </span>
                                                                        ) : (
                                                                            "Opsional"
                                                                        )}
                                                                    </div>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}

                                <div className="mt-5">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 fw-bold py-3 rounded-pill shadow-sm fs-5"
                                        disabled={loadingSubmit}
                                    >
                                        {loadingSubmit
                                            ? "Menyimpan Perubahan..."
                                            : "Update Menu"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* FOOTER */}
            <Footer />
        </div>
    );
}
