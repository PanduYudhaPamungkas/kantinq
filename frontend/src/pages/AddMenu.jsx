import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AddMenu() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [modifierGroups, setModifierGroups] = useState([]);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [basePrice, setBasePrice] = useState("");
    const [isAvailable, setIsAvailable] = useState(true);
    const [selectedModifiers, setSelectedModifiers] = useState([]);

    useEffect(() => {
        fetchModifierGroups();
    }, []);

    const fetchModifierGroups = async () => {
        try {
            const response = await api.get("/api/seller/modifiers");
            const dataGroups = response.data.data || response.data;
            setModifierGroups(dataGroups);
        } catch (error) {
            console.error("Gagal mengambil data grup modifiers:", error);
        }
    };

    const handleToggleModifier = (id) => {
        setSelectedModifiers((prev) =>
            prev.includes(id)
                ? prev.filter((modId) => modId !== id)
                : [...prev, id],
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            name,
            description,
            base_price: parseInt(basePrice),
            is_available: isAvailable,
            modifier_group_ids: selectedModifiers,
        };

        try {
            await api.post("/api/seller/menus", payload);
            alert("Menu berhasil ditambahkan!");
            navigate("/seller");
        } catch (error) {
            console.error("Gagal menyimpan menu:", error);
            alert(
                error.response?.data?.message ||
                    "Terjadi kesalahan saat menyimpan data.",
            );
        } finally {
            setLoading(false);
        }
    };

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
            {/* Bagian Atas: Navbar */}
            <Navbar
                title="KantinQ - Kelola Menu"
                rightContent={rightNavContent}
            />

            {/* Bagian Tengah: Konten Utama yang membentang fleksibel */}
            <div className="container mt-4 mb-5 flex-grow-1">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="card shadow-sm border-0 rounded-4 p-4">
                            <h4 className="fw-bold text-dark mb-4 border-bottom pb-3">
                                Tambah Menu Baru
                            </h4>

                            {/* Form Input Data */}
                            <form onSubmit={handleSubmit}>
                                {/* Input Nama Menu */}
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

                                {/* Input Harga Dasar */}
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
                                            placeholder="15000"
                                            min="0"
                                            value={basePrice}
                                            onChange={(e) =>
                                                setBasePrice(e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Input Deskripsi Menu */}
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

                                {/* Input Status Ketersediaan (Tombol Switch) */}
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

                                {/* Bagian Pilihan Opsi Tambahan (Modifiers) */}
                                <h5 className="fw-bold mb-3 mt-5 text-dark border-top pt-4">
                                    Tempelkan Modifiers Tambahan (Modifier)
                                </h5>
                                <p className="text-muted small mb-4">
                                    Centang grup modifiers di bawah ini jika
                                    menu ini memerlukan pilihan tambahan
                                    (seperti level pedas atau ekstra topping).
                                </p>

                                {/* Logika Menampilkan Modifiers */}
                                {modifierGroups.length === 0 ? (
                                    <div className="alert alert-secondary border-0 rounded-3">
                                        Anda belum memiliki Master Data Grup
                                        Modifiers. Anda bisa menambahkannya
                                        nanti melalui Dasbor.
                                    </div>
                                ) : (
                                    <div className="row">
                                        {/* Perulangan (Mapping) data modifiers */}
                                        {modifierGroups.map((group) => (
                                            <div
                                                className="col-md-6 mb-3"
                                                key={group.id}
                                            >
                                                <div
                                                    className={`card border-0 shadow-sm rounded-3 h-100 ${selectedModifiers.includes(group.id) ? "bg-primary bg-opacity-10" : "bg-white"}`}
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
                                                                id={`mod-${group.id}`}
                                                                checked={selectedModifiers.includes(
                                                                    group.id,
                                                                )}
                                                                onChange={() =>
                                                                    handleToggleModifier(
                                                                        group.id,
                                                                    )
                                                                }
                                                            />
                                                            <label
                                                                className="form-check-label w-100"
                                                                htmlFor={`mod-${group.id}`}
                                                                style={{
                                                                    cursor: "pointer",
                                                                }}
                                                            >
                                                                <div className="fw-bold text-dark">
                                                                    {group.name}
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
                                        ))}
                                    </div>
                                )}

                                {/* Tombol Simpan Form */}
                                <div className="mt-5">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 fw-bold py-3 rounded-pill shadow-sm fs-5"
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Menyimpan Data..."
                                            : "Simpan Menu"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bagian Bawah: Footer */}
            <Footer />
        </div>
    );
}
