import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DashboardSeller() {
    const [orders, setOrders] = useState([]);
    const [myMenus, setMyMenus] = useState([]);
    const [modifierGroups, setModifierGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("orders");
    const [orderSubTab, setOrderSubTab] = useState("active");

    const [userName, setUserName] = useState("");
    const [userId, setUserId] = useState(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const storedUserId = localStorage.getItem("user_id");
        if (storedUserId) setUserId(storedUserId);

        const userData = localStorage.getItem("user");
        if (userData) {
            const parsedUser = JSON.parse(userData);
            if (parsedUser.name) setUserName(parsedUser.name);
        }

        fetchOrders();
        fetchMyMenus();
        fetchModifierGroups();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get("/api/seller/orders");
            const dataOrders = response.data.data || response.data;
            setOrders(dataOrders);
        } catch (error) {
            console.error("Gagal mengambil data pesanan:", error);
            if (error.response?.status === 401) handleLogout();
        } finally {
            setLoading(false);
        }
    };

    const fetchMyMenus = async () => {
        try {
            const response = await api.get("/api/seller/menus");
            const dataMenus = response.data.data || response.data;
            setMyMenus(dataMenus);
        } catch (error) {
            console.error("Gagal mengambil menu seller:", error);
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

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            await api.put(`/api/seller/orders/${orderId}/status`, {
                status: newStatus,
            });
            alert(`Status pesanan berhasil diubah menjadi: ${newStatus}`);
            fetchOrders();
        } catch (error) {
            console.error("Gagal mengubah status:", error);
            alert("Gagal mengubah status pesanan.");
        }
    };

    const handleDeleteMenu = async (id) => {
        if (!window.confirm("Apakah Anda yakin ingin menghapus menu ini?"))
            return;
        try {
            await api.delete(`/api/seller/menus/${id}`);
            alert("Menu berhasil dihapus!");
            fetchMyMenus();
        } catch (error) {
            console.error("Gagal menghapus menu:", error);
            alert("Gagal menghapus menu.");
        }
    };

    const handleDeleteModifier = async (id) => {
        if (
            !window.confirm(
                "Yakin ingin menghapus grup opsi ini? Semua opsi di dalamnya juga akan terhapus!",
            )
        )
            return;
        try {
            await api.delete(`/api/seller/modifiers/${id}`);
            alert("Grup opsi berhasil dihapus!");
            fetchModifierGroups();
        } catch (error) {
            console.error("Gagal menghapus grup opsi:", error);
            alert("Gagal menghapus grup opsi.");
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "PENDING":
                return (
                    <span className="badge bg-warning text-dark px-3 py-2 rounded-pill shadow-sm">
                        Menunggu
                    </span>
                );
            case "PROCESSING":
                return (
                    <span className="badge bg-primary px-3 py-2 rounded-pill shadow-sm">
                        Sedang Dimasak
                    </span>
                );
            case "READY_FOR_PICKUP":
                return (
                    <span className="badge bg-info text-dark px-3 py-2 rounded-pill shadow-sm">
                        Siap Diambil
                    </span>
                );
            case "COMPLETED":
                return (
                    <span className="badge bg-success px-3 py-2 rounded-pill shadow-sm">
                        Selesai
                    </span>
                );
            case "CANCELLED":
                return (
                    <span className="badge bg-danger px-3 py-2 rounded-pill shadow-sm">
                        Dibatalkan
                    </span>
                );
            default:
                return (
                    <span className="badge bg-secondary px-3 py-2 rounded-pill shadow-sm">
                        {status}
                    </span>
                );
        }
    };

    const activeOrders = orders.filter((order) =>
        ["PENDING", "PROCESSING", "READY_FOR_PICKUP"].includes(order.status),
    );
    const historyOrders = orders.filter((order) =>
        ["COMPLETED", "CANCELLED"].includes(order.status),
    );

    const displayedOrders =
        orderSubTab === "active" ? activeOrders : historyOrders;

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
                        Memuat Dashboard...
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
                    style={{ right: 0, top: "100%" }}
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
                    style={{ zIndex: -1 }}
                    onClick={() => setIsDropdownOpen(false)}
                ></div>
            )}
        </div>
    );

    return (
        <div className="bg-light min-vh-100 d-flex flex-column">
            {/* NAVBAR */}
            <Navbar
                title="KantinQ - Dashboard Penjual"
                rightContent={profileDropdown}
            />

            {/* KONTEN UTAMA */}
            <div className="container-fluid mt-4 px-4 flex-grow-1 mb-5">
                <div className="row">
                    {/* KOLOM KIRI: SIDEBAR */}
                    <div className="col-md-3 mb-4">
                        <div className="card shadow-sm border-0 rounded-4">
                            <div className="card-body p-3">
                                <div className="list-group list-group-flush gap-2">
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 d-flex justify-content-between align-items-center ${activeTab === "orders" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() => setActiveTab("orders")}
                                    >
                                        <span>📦 Pesanan Masuk</span>
                                        {activeOrders.length > 0 && (
                                            <span
                                                className={`badge ${activeTab === "orders" ? "bg-white text-primary" : "bg-primary text-white"} rounded-pill`}
                                            >
                                                {activeOrders.length}
                                            </span>
                                        )}
                                    </button>
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 ${activeTab === "menus" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() => setActiveTab("menus")}
                                    >
                                        🍲 Daftar Menu Saya
                                    </button>
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 ${activeTab === "modifiers" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() =>
                                            setActiveTab("modifiers")
                                        }
                                    >
                                        ⚙️ Kelola Opsi (Modifier)
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* KOLOM KANAN */}
                    <div className="col-md-9">
                        {/* TAB 1: PESANAN */}
                        {activeTab === "orders" && (
                            <div className="card shadow-sm border-0 p-4 rounded-4">
                                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                                    <h3 className="fw-bold mb-0 text-dark">
                                        Manajemen Pesanan
                                    </h3>
                                    <div className="btn-group shadow-sm rounded-pill overflow-hidden">
                                        <button
                                            className={`btn fw-semibold px-4 py-2 ${orderSubTab === "active" ? "btn-primary" : "btn-light border"}`}
                                            onClick={() =>
                                                setOrderSubTab("active")
                                            }
                                        >
                                            ⚡ Aktif ({activeOrders.length})
                                        </button>
                                        <button
                                            className={`btn fw-semibold px-4 py-2 ${orderSubTab === "history" ? "btn-secondary" : "btn-light border"}`}
                                            onClick={() =>
                                                setOrderSubTab("history")
                                            }
                                        >
                                            📜 Riwayat ({historyOrders.length})
                                        </button>
                                    </div>
                                </div>

                                {displayedOrders.length === 0 ? (
                                    <div className="alert alert-info border-0 shadow-sm rounded-4 text-center py-5 mt-3">
                                        <span className="fs-1 d-block mb-3">
                                            📝
                                        </span>
                                        <h5 className="fw-bold text-dark">
                                            Pesanan Kosong
                                        </h5>
                                        <p className="text-muted mb-0">
                                            {orderSubTab === "active"
                                                ? "Belum ada pesanan aktif saat ini."
                                                : "Belum ada riwayat pesanan yang selesai atau dibatalkan."}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="row">
                                        {displayedOrders.map((order) => (
                                            <div
                                                className="col-md-6 mb-4"
                                                key={order.id}
                                            >
                                                <div
                                                    className={`card shadow-sm h-100 border-0 rounded-4 overflow-hidden`}
                                                >
                                                    {/* Top Border Color Status */}
                                                    <div
                                                        className={
                                                            order.status ===
                                                            "CANCELLED"
                                                                ? "bg-danger"
                                                                : order.status ===
                                                                    "COMPLETED"
                                                                  ? "bg-success"
                                                                  : "bg-primary"
                                                        }
                                                        style={{
                                                            height: "6px",
                                                        }}
                                                    ></div>

                                                    <div className="card-header bg-white border-bottom pb-3 pt-3 px-4 d-flex justify-content-between align-items-center">
                                                        <span className="fw-bold text-muted small bg-light px-2 py-1 rounded">
                                                            Order #{order.id}
                                                        </span>
                                                        {getStatusBadge(
                                                            order.status,
                                                        )}
                                                    </div>

                                                    <div className="card-body p-4">
                                                        <p className="mb-2 small text-secondary">
                                                            <span className="fw-bold text-dark">
                                                                Pemesan:
                                                            </span>{" "}
                                                            Pembeli ID{" "}
                                                            {order.buyer_id}
                                                        </p>
                                                        <div className="mb-4 small bg-light p-2 rounded-3 border">
                                                            <span className="fw-bold text-dark">
                                                                Catatan:{" "}
                                                            </span>
                                                            <span className="text-muted fst-italic">
                                                                {order.notes ||
                                                                    "Tidak ada catatan"}
                                                            </span>
                                                        </div>

                                                        <ul className="list-group list-group-flush mb-4">
                                                            {order.items &&
                                                                order.items.map(
                                                                    (item) => (
                                                                        <li
                                                                            className="list-group-item px-0 py-2 border-0"
                                                                            key={
                                                                                item.id
                                                                            }
                                                                        >
                                                                            <div className="d-flex justify-content-between align-items-start">
                                                                                <span className="fw-medium text-dark">
                                                                                    <span className="fw-bold">
                                                                                        {
                                                                                            item.qty
                                                                                        }

                                                                                        x
                                                                                    </span>{" "}
                                                                                    {
                                                                                        item.menu_name
                                                                                    }
                                                                                </span>
                                                                                <span className="text-success fw-bold">
                                                                                    Rp{" "}
                                                                                    {parseInt(
                                                                                        item.subtotal_price,
                                                                                    ).toLocaleString(
                                                                                        "id-ID",
                                                                                    )}
                                                                                </span>
                                                                            </div>
                                                                            {item.modifiers &&
                                                                                item
                                                                                    .modifiers
                                                                                    .length >
                                                                                    0 && (
                                                                                    <div
                                                                                        className="text-muted small ms-3 mt-1"
                                                                                        style={{
                                                                                            fontSize:
                                                                                                "0.8rem",
                                                                                        }}
                                                                                    >
                                                                                        <span className="fw-semibold">
                                                                                            Tambahan:
                                                                                        </span>{" "}
                                                                                        {item.modifiers
                                                                                            .map(
                                                                                                (
                                                                                                    mod,
                                                                                                ) =>
                                                                                                    mod.modifier_name,
                                                                                            )
                                                                                            .join(
                                                                                                ", ",
                                                                                            )}
                                                                                    </div>
                                                                                )}
                                                                        </li>
                                                                    ),
                                                                )}
                                                        </ul>

                                                        <div className="d-flex justify-content-between align-items-center border-top pt-3">
                                                            <span className="text-muted small fw-semibold">
                                                                Total Tagihan
                                                            </span>
                                                            <span className="fw-bold text-dark fs-5">
                                                                Rp{" "}
                                                                {parseInt(
                                                                    order.total_amount,
                                                                ).toLocaleString(
                                                                    "id-ID",
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {orderSubTab ===
                                                        "active" && (
                                                        <div className="card-footer bg-white border-0 px-4 pb-4 pt-0 text-end">
                                                            {order.status ===
                                                                "PENDING" && (
                                                                <button
                                                                    className="btn btn-primary w-100 fw-bold rounded-pill shadow-sm"
                                                                    onClick={() =>
                                                                        updateOrderStatus(
                                                                            order.id,
                                                                            "PROCESSING",
                                                                        )
                                                                    }
                                                                >
                                                                    Terima &
                                                                    Masak
                                                                </button>
                                                            )}
                                                            {order.status ===
                                                                "PROCESSING" && (
                                                                <button
                                                                    className="btn btn-info w-100 fw-bold text-dark rounded-pill shadow-sm"
                                                                    onClick={() =>
                                                                        updateOrderStatus(
                                                                            order.id,
                                                                            "READY_FOR_PICKUP",
                                                                        )
                                                                    }
                                                                >
                                                                    Siap Diambil
                                                                </button>
                                                            )}
                                                            {order.status ===
                                                                "READY_FOR_PICKUP" && (
                                                                <button
                                                                    className="btn btn-success w-100 fw-bold rounded-pill shadow-sm"
                                                                    onClick={() =>
                                                                        updateOrderStatus(
                                                                            order.id,
                                                                            "COMPLETED",
                                                                        )
                                                                    }
                                                                >
                                                                    Tandai
                                                                    Selesai
                                                                </button>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 2: MENU */}
                        {activeTab === "menus" && (
                            <div className="card shadow-sm border-0 p-4 rounded-4">
                                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                                    <h3 className="fw-bold mb-0 text-dark">
                                        Daftar Menu Saya
                                    </h3>
                                    <button
                                        className="btn btn-primary fw-bold px-4 rounded-pill shadow-sm"
                                        onClick={() =>
                                            navigate("/seller/add-menu")
                                        }
                                    >
                                        + Tambah Menu Baru
                                    </button>
                                </div>

                                {myMenus.length === 0 ? (
                                    <div className="alert alert-info border-0 shadow-sm rounded-4 text-center py-5 mt-3">
                                        <span className="fs-1 d-block mb-3">
                                            🍲
                                        </span>
                                        <h5 className="fw-bold text-dark">
                                            Menu Kosong
                                        </h5>
                                        <p className="text-muted mb-0">
                                            Anda belum memiliki menu yang
                                            terdaftar di sistem.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="table-responsive bg-white border rounded-4 shadow-sm p-0">
                                        <table className="table table-hover align-middle mb-0 border-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th className="py-3 px-4 border-0">
                                                        Nama Menu & Opsi
                                                    </th>
                                                    <th className="py-3 px-4 border-0">
                                                        Deskripsi
                                                    </th>
                                                    <th className="py-3 px-4 border-0">
                                                        Harga Dasar
                                                    </th>
                                                    <th className="py-3 px-4 text-center border-0">
                                                        Aksi
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {myMenus.map((menu) => (
                                                    <tr key={menu.id}>
                                                        <td className="px-4 py-3 border-bottom-0">
                                                            <div className="fw-bold text-dark mb-1">
                                                                {menu.name}
                                                            </div>
                                                            {menu.modifier_groups &&
                                                            menu.modifier_groups
                                                                .length > 0 ? (
                                                                <div className="d-flex flex-column gap-1 mt-2">
                                                                    {menu.modifier_groups.map(
                                                                        (
                                                                            group,
                                                                        ) => (
                                                                            <div
                                                                                key={
                                                                                    group.id
                                                                                }
                                                                                className="d-flex flex-wrap gap-1 align-items-center"
                                                                            >
                                                                                <span
                                                                                    className="text-secondary fw-semibold me-1"
                                                                                    style={{
                                                                                        fontSize:
                                                                                            "0.75rem",
                                                                                    }}
                                                                                >
                                                                                    {
                                                                                        group.name
                                                                                    }

                                                                                    :
                                                                                </span>
                                                                                {group.modifiers.map(
                                                                                    (
                                                                                        mod,
                                                                                    ) => (
                                                                                        <span
                                                                                            key={
                                                                                                mod.id
                                                                                            }
                                                                                            className="badge bg-light text-dark border fw-normal"
                                                                                            style={{
                                                                                                fontSize:
                                                                                                    "0.7rem",
                                                                                            }}
                                                                                        >
                                                                                            {mod.name ||
                                                                                                mod.modifier_name}
                                                                                            {mod.price_adjust !==
                                                                                                0 && (
                                                                                                <span
                                                                                                    className={
                                                                                                        mod.price_adjust >
                                                                                                        0
                                                                                                            ? "text-danger ms-1"
                                                                                                            : "text-success ms-1"
                                                                                                    }
                                                                                                >
                                                                                                    {`(${mod.price_adjust > 0 ? "+" : ""}Rp${parseInt(mod.price_adjust).toLocaleString("id-ID")})`}
                                                                                                </span>
                                                                                            )}
                                                                                        </span>
                                                                                    ),
                                                                                )}
                                                                            </div>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            ) : (
                                                                <span
                                                                    className="text-muted small fst-italic"
                                                                    style={{
                                                                        fontSize:
                                                                            "0.75rem",
                                                                    }}
                                                                >
                                                                    Tidak ada
                                                                    opsi
                                                                    tambahan
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td
                                                            className="text-muted small px-4 py-3 border-bottom-0"
                                                            style={{
                                                                maxWidth:
                                                                    "250px",
                                                                whiteSpace:
                                                                    "nowrap",
                                                                overflow:
                                                                    "hidden",
                                                                textOverflow:
                                                                    "ellipsis",
                                                            }}
                                                        >
                                                            {menu.description ||
                                                                "-"}
                                                        </td>
                                                        <td className="text-success fw-bold px-4 py-3 border-bottom-0">
                                                            Rp{" "}
                                                            {parseInt(
                                                                menu.base_price,
                                                            ).toLocaleString(
                                                                "id-ID",
                                                            )}
                                                        </td>
                                                        <td className="text-center px-4 py-3 border-bottom-0">
                                                            <button
                                                                className="btn btn-sm btn-outline-secondary fw-semibold rounded-pill px-3 me-2"
                                                                onClick={() =>
                                                                    navigate(
                                                                        `/seller/edit-menu/${menu.id}`,
                                                                    )
                                                                }
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                className="btn btn-sm btn-outline-danger fw-semibold rounded-pill px-3"
                                                                onClick={() =>
                                                                    handleDeleteMenu(
                                                                        menu.id,
                                                                    )
                                                                }
                                                            >
                                                                Hapus
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 3: KELOLA OPSI (MODIFIERS) */}
                        {activeTab === "modifiers" && (
                            <div className="card shadow-sm border-0 p-4 rounded-4">
                                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                                    <h3 className="fw-bold mb-0 text-dark">
                                        Master Data Opsi
                                    </h3>
                                    <button
                                        className="btn btn-primary fw-bold px-4 rounded-pill shadow-sm"
                                        onClick={() =>
                                            navigate("/seller/add-modifier")
                                        }
                                    >
                                        + Tambah Grup Opsi
                                    </button>
                                </div>

                                {modifierGroups.length === 0 ? (
                                    <div className="alert alert-secondary border-0 shadow-sm rounded-4 text-center py-5 mt-3">
                                        <span className="fs-1 d-block mb-3">
                                            ⚙️
                                        </span>
                                        <h5 className="fw-bold text-dark">
                                            Data Opsi Belum Ada
                                        </h5>
                                        <p className="text-muted mb-0">
                                            Klik tombol di atas untuk membuat
                                            Master Data opsi baru.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="table-responsive bg-white border rounded-4 shadow-sm p-0">
                                        <table className="table table-hover align-middle mb-0 border-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th className="py-3 px-4 border-0">
                                                        Nama Grup
                                                    </th>
                                                    <th className="py-3 px-4 border-0">
                                                        Sifat Pilihan
                                                    </th>
                                                    <th className="py-3 px-4 border-0">
                                                        Batas (Min-Max)
                                                    </th>
                                                    <th className="py-3 px-4 border-0">
                                                        Daftar Opsi & Harga
                                                    </th>
                                                    <th className="py-3 px-4 text-center border-0">
                                                        Aksi
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {modifierGroups.map((group) => (
                                                    <tr key={group.id}>
                                                        <td className="fw-bold text-dark px-4 py-3 border-bottom-0">
                                                            {group.name}
                                                        </td>
                                                        <td className="px-4 py-3 border-bottom-0">
                                                            {group.is_required ==
                                                            1 ? (
                                                                <span className="badge bg-danger rounded-pill px-3 py-2">
                                                                    Wajib Diisi
                                                                </span>
                                                            ) : (
                                                                <span className="badge bg-secondary rounded-pill px-3 py-2">
                                                                    Opsional
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="text-center fw-semibold text-muted px-4 py-3 border-bottom-0">
                                                            {
                                                                group.min_selections
                                                            }{" "}
                                                            -{" "}
                                                            {
                                                                group.max_selections
                                                            }
                                                        </td>
                                                        <td className="px-4 py-3 border-bottom-0">
                                                            {group.modifiers &&
                                                            group.modifiers
                                                                .length > 0 ? (
                                                                <div className="d-flex flex-wrap gap-1">
                                                                    {group.modifiers.map(
                                                                        (
                                                                            mod,
                                                                        ) => (
                                                                            <span
                                                                                key={
                                                                                    mod.id
                                                                                }
                                                                                className="badge bg-light text-dark border fw-normal"
                                                                                style={{
                                                                                    fontSize:
                                                                                        "0.75rem",
                                                                                }}
                                                                            >
                                                                                {mod.name ||
                                                                                    mod.modifier_name}
                                                                                {mod.price_adjust !=
                                                                                    0 && (
                                                                                    <span
                                                                                        className={
                                                                                            mod.price_adjust >
                                                                                            0
                                                                                                ? "text-danger ms-1 fw-bold"
                                                                                                : "text-success ms-1 fw-bold"
                                                                                        }
                                                                                    >
                                                                                        {`(${mod.price_adjust > 0 ? "+" : ""}Rp${parseInt(mod.price_adjust).toLocaleString("id-ID")})`}
                                                                                    </span>
                                                                                )}
                                                                            </span>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            ) : (
                                                                <span className="text-muted small fst-italic">
                                                                    Belum ada
                                                                    opsi
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="text-center px-4 py-3 border-bottom-0">
                                                            <button
                                                                className="btn btn-sm btn-outline-secondary fw-semibold rounded-pill px-3 me-2"
                                                                onClick={() =>
                                                                    navigate(
                                                                        `/seller/edit-modifier/${group.id}`,
                                                                    )
                                                                }
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                className="btn btn-sm btn-outline-danger fw-semibold rounded-pill px-3"
                                                                onClick={() =>
                                                                    handleDeleteModifier(
                                                                        group.id,
                                                                    )
                                                                }
                                                            >
                                                                Hapus
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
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
