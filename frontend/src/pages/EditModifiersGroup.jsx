import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function EditModifierGroup() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const [name, setName] = useState("");
    const [isRequired, setIsRequired] = useState(false);
    const [minSelections, setMinSelections] = useState(0);
    const [maxSelections, setMaxSelections] = useState(1);
    const [modifiers, setModifiers] = useState([]);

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

        fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            const response = await api.get("/api/seller/modifiers");
            const allGroups = response.data.data || response.data;
            const currentGroup = allGroups.find((g) => g.id === parseInt(id));

            if (!currentGroup) {
                alert("Grup modifiers tidak ditemukan!");
                navigate("/seller");
                return;
            }

            setName(currentGroup.name);
            setIsRequired(
                currentGroup.is_required === 1 ||
                    currentGroup.is_required === true,
            );
            setMinSelections(currentGroup.min_selections);
            setMaxSelections(currentGroup.max_selections);
            setModifiers(currentGroup.modifiers || []);
        } catch (error) {
            console.error("Gagal mengambil data:", error);
            alert("Gagal memuat data master modifiers.");
            navigate("/seller");
        } finally {
            setFetching(false);
        }
    };

    const handleAddOption = () => {
        setModifiers([...modifiers, { name: "", price_adjust: 0 }]);
    };

    const handleRemoveOption = (index) => {
        const newModifiers = [...modifiers];
        newModifiers.splice(index, 1);
        setModifiers(newModifiers);
    };

    const handleOptionChange = (index, field, value) => {
        const newModifiers = [...modifiers];
        newModifiers[index][field] = value;
        setModifiers(newModifiers);
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (modifiers.length === 0) {
            alert("Minimal harus ada 1 modifiers!");
            return;
        }

        setLoading(true);

        const payload = {
            name,
            is_required: isRequired,
            min_selections: parseInt(minSelections),
            max_selections: parseInt(maxSelections),
            modifiers: modifiers.map((m) => ({
                id: m.id || null,
                name: m.name,
                price_adjust: parseInt(m.price_adjust) || 0,
            })),
        };

        try {
            await api.put(`/api/seller/modifiers/${id}`, payload);
            alert("Grup modifiers berhasil diperbarui!");
            navigate("/seller");
        } catch (error) {
            console.error("Gagal update:", error);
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
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div className="text-center">
                    <div
                        className="spinner-border text-primary mb-3"
                        role="status"
                        style={{ width: "3rem", height: "3rem" }}
                    ></div>
                    <h4 className="fw-bold text-primary">
                        Memuat Data modifiers...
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
        </div>
    );

    return (
        <div className="bg-light min-vh-100 d-flex flex-column">
            {/* NAVBAR */}
            <Navbar
                title="KantinQ - Edit Grup modifiers"
                rightContent={rightNavContent}
            />

            {/* KONTEN UTAMA */}
            <div className="container mt-4 mb-5 flex-grow-1">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="card shadow-sm border-0 rounded-4 p-4">
                            <h4 className="fw-bold text-dark mb-4 border-bottom pb-3">
                                Edit Grup modifiers: {name}
                            </h4>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">
                                        Nama Grup modifiers
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                        placeholder="Contoh: Level Pedas, Pilihan Es"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="row mb-4">
                                    <div className="col-md-4 mb-3 mb-md-0">
                                        <label className="form-label fw-semibold text-secondary">
                                            Sifat Pilihan
                                        </label>
                                        <select
                                            className="form-select bg-light border-0 px-3 py-2 rounded-3 text-dark fw-medium"
                                            value={isRequired}
                                            onChange={(e) =>
                                                setIsRequired(
                                                    e.target.value === "true",
                                                )
                                            }
                                        >
                                            <option value="true">
                                                Wajib Pilih
                                            </option>
                                            <option value="false">
                                                modifiersonal
                                            </option>
                                        </select>
                                    </div>
                                    <div className="col-md-4 mb-3 mb-md-0">
                                        <label className="form-label fw-semibold text-secondary">
                                            Min. Pilih
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                            min="0"
                                            value={minSelections}
                                            onChange={(e) =>
                                                setMinSelections(e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold text-secondary">
                                            Max. Pilih
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                            min="1"
                                            value={maxSelections}
                                            onChange={(e) =>
                                                setMaxSelections(e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between align-items-center mb-3 mt-5 border-top pt-4">
                                    <h5 className="fw-bold text-dark mb-0">
                                        Daftar modifiers di dalam Grup Ini
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-success fw-bold rounded-pill px-3 shadow-sm"
                                        onClick={handleAddOption}
                                    >
                                        + Tambah Baris
                                    </button>
                                </div>

                                {/* List modifiers Dinamis */}
                                <div className="bg-light p-3 rounded-4 border">
                                    {modifiers.length === 0 ? (
                                        <div className="text-center py-3 text-muted small fst-italic">
                                            Belum ada modifiers. Silakan klik
                                            tombol "+ Tambah Baris" di atas.
                                        </div>
                                    ) : (
                                        modifiers.map((mod, index) => (
                                            <div
                                                className="row mb-3 align-items-center bg-white p-2 rounded-3 shadow-sm mx-0"
                                                key={index}
                                            >
                                                <div className="col-md-5 mb-2 mb-md-0">
                                                    <input
                                                        type="text"
                                                        className="form-control border-0 bg-light px-3 py-2"
                                                        placeholder={`Nama modifiers (Cth: Pedas Banget)`}
                                                        value={mod.name}
                                                        onChange={(e) =>
                                                            handleOptionChange(
                                                                index,
                                                                "name",
                                                                e.target.value,
                                                            )
                                                        }
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-5 mb-2 mb-md-0">
                                                    <div className="input-group">
                                                        <span className="input-group-text bg-light border-0 text-muted fw-bold rounded-start-3">
                                                            Rp
                                                        </span>
                                                        <input
                                                            type="number"
                                                            className="form-control border-0 bg-light px-3 py-2 rounded-end-3"
                                                            placeholder="Harga (0 jika gratis)"
                                                            value={
                                                                mod.price_adjust
                                                            }
                                                            onChange={(e) =>
                                                                handleOptionChange(
                                                                    index,
                                                                    "price_adjust",
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-2 text-md-end text-center">
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-danger btn-sm fw-bold rounded-pill px-3"
                                                        onClick={() =>
                                                            handleRemoveOption(
                                                                index,
                                                            )
                                                        }
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                <div className="mt-5">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 fw-bold py-3 rounded-pill shadow-sm fs-5"
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Menyimpan Perubahan..."
                                            : "Update Grup modifiers"}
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
