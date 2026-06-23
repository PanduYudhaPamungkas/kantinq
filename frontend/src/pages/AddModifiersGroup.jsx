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
    const [isRequired, setIsRequired] = useState("1");
    const [minSelections, setMinSelections] = useState(1);
    const [maxSelections, setMaxSelections] = useState(1);

    const [modifiers, setModifiers] = useState([]);

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            const response = await api.get("/api/seller/modifiers");
            const allGroups = response.data.data || response.data;
            const currentGroup = allGroups.find((g) => g.id === parseInt(id));

            if (!currentGroup) {
                alert("Grup modifier tidak ditemukan!");
                navigate("/seller");
                return;
            }

            setName(currentGroup.name);
            setIsRequired(
                currentGroup.is_required === 1 ||
                    currentGroup.is_required === true
                    ? "1"
                    : "0",
            );
            setMinSelections(currentGroup.min_selections);
            setMaxSelections(currentGroup.max_selections);

            const formattedModifiers = (currentGroup.modifiers || []).map(
                (m) => ({
                    id: m.id,
                    name: m.name || m.modifier_name,
                    price_adjust: m.price_adjust,
                }),
            );
            setModifiers(formattedModifiers);
        } catch (error) {
            console.error("Gagal mengambil data:", error);
            alert("Gagal memuat data master modifier.");
            navigate("/seller");
        } finally {
            setFetching(false);
        }
    };

    const handleAddModifierRow = () => {
        setModifiers([...modifiers, { name: "", price_adjust: 0 }]);
    };

    const handleRemoveModifierRow = (index) => {
        const newModifiers = [...modifiers];
        newModifiers.splice(index, 1);
        setModifiers(newModifiers);
    };

    const handleModifierChange = (index, field, value) => {
        const newModifiers = [...modifiers];
        newModifiers[index][field] = value;
        setModifiers(newModifiers);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (modifiers.length === 0 || modifiers[0].name === "") {
            alert("Minimal harus ada 1 modifier tambahan yang diisi!");
            return;
        }

        setLoading(true);

        const payload = {
            name,
            is_required: parseInt(isRequired),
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
            alert("Grup Modifier berhasil diperbarui!");
            navigate("/seller");
        } catch (error) {
            console.error("Gagal update:", error);
            if (error.response?.status === 422) {
                alert(
                    "Validasi Gagal dari Laravel:\n" +
                        JSON.stringify(error.response.data.errors, null, 2),
                );
            } else {
                const errorMessage =
                    error.response?.data?.message || error.message;
                alert(
                    `API Gagal! Code: ${error.response?.status}\nPesan: ${errorMessage}`,
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const rightNavContent = (
        <button
            className="btn btn-outline-light btn-sm fw-semibold rounded-pill px-3"
            onClick={() => navigate("/seller")}
        >
            &larr; Batal
        </button>
    );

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
                        Memuat Data Modifiers...
                    </h4>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100 d-flex flex-column">
            {/* Bagian Atas: Navbar */}
            <Navbar
                title="KantinQ - Edit Modifier"
                rightContent={rightNavContent}
            />

            {/* Bagian Tengah: Konten Utama Form */}
            <div className="container mt-4 mb-5 flex-grow-1">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="card shadow-sm border-0 rounded-4 p-4">
                            <h4 className="fw-bold text-dark mb-4 border-bottom pb-3">
                                Edit Grup Modifier: {name}
                            </h4>

                            <form onSubmit={handleSubmit}>
                                {/* --- BAGIAN A: PENGATURAN GRUP --- */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">
                                        Nama Grup Modifier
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
                                                setIsRequired(e.target.value)
                                            }
                                        >
                                            <option value="1">
                                                Wajib Pilih
                                            </option>
                                            <option value="0">Opsional</option>
                                        </select>
                                    </div>
                                    <div className="col-md-4 mb-3 mb-md-0">
                                        <label className="form-label fw-semibold text-secondary">
                                            Minimal Pilih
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
                                            Maksimal Pilih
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

                                {/* --- BAGIAN B: DAFTAR BARIS OPSI (MODIFIERS) --- */}
                                <div className="d-flex justify-content-between align-items-center mb-3 mt-5 border-top pt-4">
                                    <h5 className="fw-bold text-dark mb-0">
                                        Daftar Modifier di dalam Grup Ini
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-success fw-bold rounded-pill px-3 shadow-sm"
                                        onClick={handleAddModifierRow}
                                    >
                                        + Tambah Baris
                                    </button>
                                </div>

                                {/* Area Map (Perulangan) Baris Input Modifiers */}
                                <div className="bg-light p-3 rounded-4 border">
                                    {modifiers.length === 0 ? (
                                        <div className="text-center py-3 text-muted small fst-italic">
                                            Belum ada modifier. Silakan klik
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
                                                        placeholder={`Nama Modifier (Cth: Pedas Banget)`}
                                                        value={mod.name}
                                                        onChange={(e) =>
                                                            handleModifierChange(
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
                                                                handleModifierChange(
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
                                                            handleRemoveModifierRow(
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

                                {/* --- BAGIAN C: TOMBOL SUBMIT --- */}
                                <div className="mt-5">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 fw-bold py-3 rounded-pill shadow-sm fs-5"
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Menyimpan Perubahan..."
                                            : "Update Grup Modifiers"}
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
