import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MakeOrder() {
    const location = useLocation();
    const navigate = useNavigate();

    const { menu, selectedKantin } = location.state || {};

    const [qty, setQty] = useState(1);
    const [selectedModifiers, setSelectedModifiers] = useState({});
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!menu || !selectedKantin) {
            navigate("/buyer");
        }
    }, [menu, selectedKantin, navigate]);

    if (!menu) return null;

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const incrementQty = () => setQty((prev) => prev + 1);
    const decrementQty = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));

    const handleModifierToggle = (groupId, modifier, groupMaxSelections) => {
        setSelectedModifiers((prev) => {
            const currentGroupSelections = prev[groupId] || [];
            const isSelected = currentGroupSelections.some(
                (m) => m.id === modifier.id,
            );

            let newGroupSelections;
            if (isSelected) {
                newGroupSelections = currentGroupSelections.filter(
                    (m) => m.id !== modifier.id,
                );
            } else {
                if (
                    groupMaxSelections &&
                    currentGroupSelections.length >= groupMaxSelections
                ) {
                    alert(
                        `Modifiers ini maksimal hanya boleh memilih ${groupMaxSelections} item!`,
                    );
                    return prev;
                }
                newGroupSelections = [...currentGroupSelections, modifier];
            }

            return { ...prev, [groupId]: newGroupSelections };
        });
    };

    const flatModifiers = Object.values(selectedModifiers).flat();
    const modifierTotal = flatModifiers.reduce(
        (sum, mod) => sum + parseInt(mod.price_adjust),
        0,
    );
    const pricePerItem = parseInt(menu.base_price) + modifierTotal;
    const grandTotal = pricePerItem * qty;

    const handleSubmitOrder = async () => {
        if (menu.modifier_groups) {
            for (const group of menu.modifier_groups) {
                const selectedCount = (selectedModifiers[group.id] || [])
                    .length;
                if (group.is_required && selectedCount < group.min_selections) {
                    alert(
                        `Mohon pilih modifiers "${group.name}" minimal ${group.min_selections} pilihan sebelum melanjutkan!`,
                    );
                    return;
                }
            }
        }

        setLoading(true);
        try {
            const payload = {
                seller_id: selectedKantin,
                notes: notes,
                items: [
                    {
                        menu_id: menu.id,
                        menu_name: menu.name,
                        qty: qty,
                        subtotal_price: grandTotal,
                        modifier_ids: flatModifiers.map((m) => m.id),
                        modifiers: flatModifiers.map((m) => ({
                            modifier_id: m.id,
                            modifier_name: m.name,
                        })),
                    },
                ],
            };

            await api.post("/api/buyer/orders", payload);
            alert("Pesanan berhasil dikirim ke Penjual!");
            navigate("/buyer");
        } catch (error) {
            console.error("Gagal mengirim pesanan:", error);
            alert(
                "Terjadi kesalahan saat memproses pesanan. Silakan coba lagi.",
            );
        } finally {
            setLoading(false);
        }
    };

    const profileDropdown = (
        <div className="dropdown">
            <button
                className="btn btn-light btn-sm fw-bold dropdown-toggle d-flex align-items-center shadow-sm rounded-pill px-3 py-1"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
            >
                <div
                    className="bg-primary text-white rounded-circle d-flex justify-content-center align-items-center me-2"
                    style={{ width: "24px", height: "24px", fontSize: "12px" }}
                >
                    P
                </div>
                Pandu
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2 rounded-3">
                <li>
                    <a className="dropdown-item fw-medium py-2" href="#profile">
                        👤 Profil Saya
                    </a>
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
        </div>
    );

    return (
        <div className="bg-light min-vh-100 d-flex flex-column">
            {/* NAVBAR*/}
            <Navbar
                title="KantinQ - Area Pembeli"
                rightContent={profileDropdown}
            />

            {/* KONTEN UTAMA */}
            <div
                className="container mt-4 mb-5 flex-grow-1"
                style={{ maxWidth: "700px" }}
            >
                <h3 className="fw-bold text-dark mb-4">Rincian Pesanan</h3>

                {/* KARTU INFO MENU */}
                <div className="card shadow-sm border-0 rounded-4 mb-4 overflow-hidden">
                    <div
                        className="bg-primary bg-opacity-10 d-flex justify-content-center align-items-center"
                        style={{ height: "180px" }}
                    >
                        <span className="fs-1">🍲</span>
                    </div>
                    <div className="card-body p-4">
                        <div className="d-flex justify-content-between align-items-start">
                            <div>
                                <h4 className="fw-bold mb-2 text-dark">
                                    {menu.name}
                                </h4>
                                <p className="text-muted small mb-0">
                                    {menu.description ||
                                        "Makanan lezat siap saji."}
                                </p>
                            </div>
                            <h4 className="fw-bold text-primary mb-0">
                                Rp{" "}
                                {parseInt(menu.base_price).toLocaleString(
                                    "id-ID",
                                )}
                            </h4>
                        </div>
                    </div>
                </div>

                {/* AREA PILIHAN MODIFIERS */}
                {menu.modifier_groups && menu.modifier_groups.length > 0 && (
                    <div className="mb-4">
                        <h5 className="fw-bold mb-3 text-dark">
                            Pilihan Tambahan:
                        </h5>
                        {menu.modifier_groups.map((group) => (
                            <div
                                className="card shadow-sm border-0 rounded-4 mb-3"
                                key={group.id}
                            >
                                <div className="card-header bg-white border-bottom pb-2 pt-3 px-4 d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 className="fw-bold mb-1 text-dark">
                                            {group.name}
                                        </h6>
                                        <small className="text-muted">
                                            {group.is_required
                                                ? `Wajib pilih (Min. ${group.min_selections})`
                                                : "Opsional"}
                                        </small>
                                    </div>
                                    {group.is_required && (
                                        <span className="badge bg-danger rounded-pill px-3 py-2">
                                            Wajib
                                        </span>
                                    )}
                                </div>
                                <div className="card-body p-0">
                                    <ul className="list-group list-group-flush rounded-4">
                                        {group.modifiers.map((mod) => {
                                            const isChecked = (
                                                selectedModifiers[group.id] ||
                                                []
                                            ).some((m) => m.id === mod.id);
                                            return (
                                                <label
                                                    className={`list-group-item d-flex justify-content-between align-items-center py-3 px-4 ${isChecked ? "bg-primary bg-opacity-10" : ""}`}
                                                    style={{
                                                        cursor: "pointer",
                                                        transition: "0.2s",
                                                    }}
                                                    key={mod.id}
                                                >
                                                    <div className="d-flex align-items-center">
                                                        <input
                                                            type="checkbox"
                                                            className="form-check-input me-3 mt-0"
                                                            style={{
                                                                width: "1.2em",
                                                                height: "1.2em",
                                                                cursor: "pointer",
                                                            }}
                                                            checked={isChecked}
                                                            onChange={() =>
                                                                handleModifierToggle(
                                                                    group.id,
                                                                    mod,
                                                                    group.max_selections,
                                                                )
                                                            }
                                                        />
                                                        <span className="fw-semibold text-dark">
                                                            {mod.name}
                                                        </span>
                                                    </div>
                                                    <span
                                                        className={
                                                            mod.price_adjust > 0
                                                                ? "text-danger small fw-bold"
                                                                : "text-success small fw-bold"
                                                        }
                                                    >
                                                        {mod.price_adjust != 0
                                                            ? `+ Rp ${parseInt(mod.price_adjust).toLocaleString("id-ID")}`
                                                            : "Gratis"}
                                                    </span>
                                                </label>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* AREA CATATAN */}
                <div className="card shadow-sm border-0 rounded-4 mb-5">
                    <div className="card-body p-4">
                        <label className="fw-bold mb-2 text-dark">
                            Catatan Tambahan (Opsional)
                        </label>
                        <textarea
                            className="form-control bg-light border-0 px-3 py-2 rounded-3"
                            rows="2"
                            placeholder="Contoh: Jangan pakai sayur, pedasnya sedeng aja..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        ></textarea>
                    </div>
                </div>

                {/* ACTION BUTTONS: Batal - Qty - Pesan (Natural Flow, Not Sticky) */}
                <div className="card shadow-sm border-0 rounded-4 bg-white p-3">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                        {/* Tombol Batal */}
                        <button
                            className="btn btn-outline-secondary fw-bold rounded-pill px-4"
                            onClick={() => navigate("/buyer")}
                            disabled={loading}
                        >
                            Batal
                        </button>

                        {/* Kontrol Jumlah (Qty) */}
                        <div className="d-flex align-items-center bg-light rounded-pill px-2 py-1 border">
                            <button
                                className="btn btn-sm btn-light rounded-circle fw-bold text-primary"
                                style={{ width: "32px", height: "32px" }}
                                onClick={decrementQty}
                            >
                                -
                            </button>
                            <span className="mx-3 fw-bold fs-5 text-dark">
                                {qty}
                            </span>
                            <button
                                className="btn btn-sm btn-light rounded-circle fw-bold text-primary"
                                style={{ width: "32px", height: "32px" }}
                                onClick={incrementQty}
                            >
                                +
                            </button>
                        </div>

                        {/* Tombol Pesan */}
                        <button
                            className="btn btn-primary fw-bold px-4 py-2 rounded-pill shadow-sm"
                            onClick={handleSubmitOrder}
                            disabled={loading}
                        >
                            {loading
                                ? "Memproses..."
                                : `Pesan - Rp ${grandTotal.toLocaleString("id-ID")}`}
                        </button>
                    </div>
                </div>
            </div>

            {/* FOOTER */}
            <Footer />
        </div>
    );
}
