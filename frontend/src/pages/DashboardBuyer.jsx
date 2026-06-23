import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DashboardBuyer() {
    const [menus, setMenus] = useState([]);
    const [kantinList, setKantinList] = useState([]);
    const [selectedKantin, setSelectedKantin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("pesan");
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(false);

    // STATE UNTUK PROFIL
    const [userName, setUserName] = useState("Pengguna");
    const [userId, setUserId] = useState(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const storedUserId = localStorage.getItem("user_id");

        if (storedUserId) {
            setUserId(storedUserId);
            setUserName("");
        }

        fetchMenus();
        fetchOrders();
    }, []);

    const fetchMenus = async () => {
        try {
            const response = await api.get("/api/buyer/menus");
            let allMenus = [];

            if (Array.isArray(response.data.data)) {
                allMenus = response.data.data;
            } else if (Array.isArray(response.data)) {
                allMenus = response.data;
            } else if (
                response.data.data &&
                Array.isArray(response.data.data.data)
            ) {
                allMenus = response.data.data.data;
            }

            setMenus(allMenus);

            if (allMenus.length > 0) {
                const uniqueSellers = [
                    ...new Set(allMenus.map((menu) => menu.seller_id)),
                ];
                setKantinList(uniqueSellers);
            } else {
                setKantinList([]);
            }
        } catch (error) {
            console.error("Gagal mengambil menu:", error);
            if (error.response?.status === 401) {
                handleLogout();
            }
        } finally {
            setLoading(false);
        }
    };

    const fetchOrders = async () => {
        setLoadingOrders(true);
        try {
            const response = await api.get("/api/buyer/orders");
            const dataOrders = response.data.data || response.data;
            setOrders(Array.isArray(dataOrders) ? dataOrders : []);
        } catch (error) {
            console.error("Gagal mengambil data pesanan:", error);
        } finally {
            setLoadingOrders(false);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const getKantinName = (id) => {
        const namaKantin = {
            3: "Warung Bu Mi",
            5: "Kantin Barokah",
            7: "Kantin Makmur",
        };
        return namaKantin[id] || `Kantin Cabang ${id}`;
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "PENDING":
                return (
                    <span className="badge bg-warning text-dark px-3 py-2 rounded-pill shadow-sm">
                        Menunggu Konfirmasi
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

    const activeOrders = orders.filter(
        (o) => !["COMPLETED", "CANCELLED"].includes(o.status),
    );
    const historyOrders = orders.filter((o) =>
        ["COMPLETED", "CANCELLED"].includes(o.status),
    );

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div className="text-center">
                    <div
                        className="spinner-border text-primary mb-3"
                        role="status"
                        style={{ width: "3rem", height: "3rem" }}
                    ></div>
                    <h4 className="fw-bold text-primary">Memuat Kantin...</h4>
                </div>
            </div>
        );
    }

    const displayedMenus = menus.filter(
        (menu) => menu.seller_id === selectedKantin,
    );

    const profileDropdown = (
        <div className="dropdown position-relative">
            <button
                className="btn btn-light btn-sm fw-bold d-flex align-items-center shadow-sm rounded-pill px-3 py-1 border"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
                {/* Avatar Profil Default */}
                <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Profile Avatar"
                    className="rounded-circle"
                    style={{
                        width: "24px",
                        height: "24px",
                        objectFit: "cover",
                        justifyContent: "center",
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
                                        "ID pengguna belum dimuat atau hilang. Silakan Logout dan Login kembali.",
                                    );
                                }
                            }}
                        >
                            👤 Profil Saya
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
            <Navbar title="KantinQ" rightContent={profileDropdown} />

            {/* KONTEN UTAMA */}
            <div className="container-fluid mt-4 px-4 flex-grow-1 mb-5">
                <div className="row">
                    {/* SIDEBAR */}
                    <div className="col-md-3 mb-4">
                        <div className="card shadow-sm border-0 rounded-4">
                            <div className="card-body p-3">
                                <div className="list-group list-group-flush gap-2">
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 ${activeTab === "pesan" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() => setActiveTab("pesan")}
                                    >
                                        🍔 Pesan Makanan
                                    </button>
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 d-flex justify-content-between align-items-center ${activeTab === "terkini" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() => setActiveTab("terkini")}
                                    >
                                        <span>⚡ Pesanan Terkini</span>
                                        {activeOrders.length > 0 && (
                                            <span
                                                className={`badge ${activeTab === "terkini" ? "bg-white text-primary" : "bg-primary text-white"} rounded-pill`}
                                            >
                                                {activeOrders.length}
                                            </span>
                                        )}
                                    </button>
                                    <button
                                        className={`list-group-item list-group-item-action fw-semibold border-0 rounded-3 ${activeTab === "riwayat" ? "active bg-primary text-white shadow-sm" : "bg-light text-dark"}`}
                                        onClick={() => setActiveTab("riwayat")}
                                    >
                                        📜 Riwayat Pesanan
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* KONTEN KANAN */}
                    <div className="col-md-9">
                        {/* TAB 1: PESAN MAKANAN */}
                        {activeTab === "pesan" && (
                            <div className="card shadow-sm border-0 p-4 rounded-4">
                                {!selectedKantin ? (
                                    <div>
                                        <h4 className="fw-bold mb-4 text-dark">
                                            Pilih Kantin
                                        </h4>
                                        <div className="row">
                                            {kantinList.map((sellerId) => (
                                                <div
                                                    className="col-md-4 mb-4"
                                                    key={sellerId}
                                                >
                                                    <div
                                                        className="card shadow-sm h-100 border-0 rounded-4 overflow-hidden"
                                                        style={{
                                                            cursor: "pointer",
                                                            transition:
                                                                "transform 0.2s",
                                                        }}
                                                        onClick={() =>
                                                            setSelectedKantin(
                                                                sellerId,
                                                            )
                                                        }
                                                        onMouseEnter={(e) =>
                                                            (e.currentTarget.style.transform =
                                                                "translateY(-5px)")
                                                        }
                                                        onMouseLeave={(e) =>
                                                            (e.currentTarget.style.transform =
                                                                "translateY(0)")
                                                        }
                                                    >
                                                        <div className="bg-primary bg-opacity-10 py-4 d-flex justify-content-center">
                                                            <span className="fs-1">
                                                                🏪
                                                            </span>
                                                        </div>
                                                        <div className="card-body text-center py-4">
                                                            <h5 className="card-title text-primary fw-bold mb-2">
                                                                {getKantinName(
                                                                    sellerId,
                                                                )}
                                                            </h5>
                                                            <span className="text-muted small fw-medium">
                                                                Klik untuk lihat
                                                                menu &rarr;
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            {kantinList.length === 0 && (
                                                <div className="col-12">
                                                    <div className="alert alert-warning rounded-4 border-0 shadow-sm">
                                                        Belum ada kantin yang
                                                        buka hari ini.
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <button
                                            className="btn btn-sm btn-light fw-semibold mb-4 px-3 shadow-sm rounded-pill"
                                            onClick={() =>
                                                setSelectedKantin(null)
                                            }
                                        >
                                            &larr; Kembali
                                        </button>
                                        <h4 className="fw-bold mb-4 text-dark">
                                            Menu di{" "}
                                            {getKantinName(selectedKantin)}
                                        </h4>

                                        <div className="row">
                                            {displayedMenus.map((menu) => (
                                                <div
                                                    className="col-md-4 mb-4"
                                                    key={menu.id}
                                                >
                                                    <div className="card shadow-sm h-100 border-0 rounded-4 overflow-hidden">
                                                        <div className="card-body d-flex flex-column p-4">
                                                            <h5 className="card-title fw-bold text-dark mb-1">
                                                                {menu.name}
                                                            </h5>
                                                            <p className="card-text text-muted small flex-grow-1 mb-3">
                                                                {menu.description ||
                                                                    "Makanan lezat siap saji."}
                                                            </p>
                                                            <h5 className="text-primary fw-bold mb-4">
                                                                Rp{" "}
                                                                {parseInt(
                                                                    menu.base_price,
                                                                ).toLocaleString(
                                                                    "id-ID",
                                                                )}
                                                            </h5>
                                                            <button
                                                                className="btn btn-primary w-100 mt-auto fw-bold rounded-pill shadow-sm"
                                                                onClick={() =>
                                                                    navigate(
                                                                        "/buyer/order/" +
                                                                            menu.id,
                                                                        {
                                                                            state: {
                                                                                menu,
                                                                                selectedKantin,
                                                                            },
                                                                        },
                                                                    )
                                                                }
                                                            >
                                                                Pesan
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 2: PESANAN TERKINI */}
                        {activeTab === "terkini" && (
                            <div>
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <h4 className="fw-bold mb-0 text-dark">
                                        Pesanan Sedang Diproses
                                    </h4>
                                    <button
                                        className="btn btn-sm btn-primary fw-semibold rounded-pill px-3 shadow-sm"
                                        onClick={fetchOrders}
                                    >
                                        Refresh
                                    </button>
                                </div>
                                {loadingOrders ? (
                                    <div className="text-center py-5">
                                        <div
                                            className="spinner-border text-primary"
                                            role="status"
                                        ></div>
                                    </div>
                                ) : activeOrders.length === 0 ? (
                                    <div className="alert alert-info border-0 shadow-sm rounded-4 text-center py-5">
                                        <span className="fs-1 d-block mb-3">
                                            🍽️
                                        </span>
                                        <h5 className="fw-bold text-dark">
                                            Belum Ada Pesanan
                                        </h5>
                                        <p className="text-muted mb-0">
                                            Anda tidak memiliki pesanan yang
                                            sedang diproses.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="row">
                                        {activeOrders.map((order) => (
                                            <div
                                                className="col-md-6 mb-4"
                                                key={order.id}
                                            >
                                                <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                                                    <div
                                                        className="bg-primary"
                                                        style={{
                                                            height: "6px",
                                                        }}
                                                    ></div>
                                                    <div className="card-body p-4">
                                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                                            <span className="fw-bold text-muted small bg-light px-2 py-1 rounded">
                                                                Order #
                                                                {order.id}
                                                            </span>
                                                            {getStatusBadge(
                                                                order.status,
                                                            )}
                                                        </div>
                                                        <h5 className="fw-bold text-dark mb-3">
                                                            {getKantinName(
                                                                order.seller_id,
                                                            )}
                                                        </h5>
                                                        <ul className="list-unstyled small mb-4 text-secondary">
                                                            {order.items?.map(
                                                                (item, idx) => (
                                                                    <li
                                                                        key={
                                                                            idx
                                                                        }
                                                                        className="mb-1"
                                                                    >
                                                                        <span className="fw-bold text-dark">
                                                                            {
                                                                                item.qty
                                                                            }
                                                                            x
                                                                        </span>{" "}
                                                                        {
                                                                            item.menu_name
                                                                        }
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ul>
                                                        <div className="d-flex justify-content-between align-items-center border-top pt-3">
                                                            <span className="text-muted small fw-semibold">
                                                                Total Tagihan
                                                            </span>
                                                            <span className="fw-bold text-primary fs-5">
                                                                Rp{" "}
                                                                {parseInt(
                                                                    order.total_amount,
                                                                ).toLocaleString(
                                                                    "id-ID",
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 3: RIWAYAT PESANAN */}
                        {activeTab === "riwayat" && (
                            <div>
                                <h4 className="fw-bold mb-4 text-dark">
                                    Riwayat Pesanan Selesai
                                </h4>
                                {loadingOrders ? (
                                    <div className="text-center py-5">
                                        <div
                                            className="spinner-border text-primary"
                                            role="status"
                                        ></div>
                                    </div>
                                ) : historyOrders.length === 0 ? (
                                    <div className="alert alert-secondary border-0 shadow-sm rounded-4 text-center py-5">
                                        <span className="fs-1 d-block mb-3">
                                            📜
                                        </span>
                                        <h5 className="fw-bold text-dark">
                                            Belum Ada Riwayat
                                        </h5>
                                        <p className="text-muted mb-0">
                                            Catatan pesanan Anda akan muncul di
                                            sini setelah selesai.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="row">
                                        {historyOrders.map((order) => (
                                            <div
                                                className="col-md-6 mb-4"
                                                key={order.id}
                                            >
                                                <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden opacity-75">
                                                    <div
                                                        className={
                                                            order.status ===
                                                            "CANCELLED"
                                                                ? "bg-danger"
                                                                : "bg-success"
                                                        }
                                                        style={{
                                                            height: "6px",
                                                        }}
                                                    ></div>
                                                    <div className="card-body p-4">
                                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                                            <span className="fw-bold text-muted small bg-light px-2 py-1 rounded">
                                                                Order #
                                                                {order.id}
                                                            </span>
                                                            {getStatusBadge(
                                                                order.status,
                                                            )}
                                                        </div>
                                                        <h6 className="fw-bold text-dark mb-3">
                                                            {getKantinName(
                                                                order.seller_id,
                                                            )}
                                                        </h6>
                                                        <ul className="list-unstyled small mb-4 text-secondary">
                                                            {order.items?.map(
                                                                (item, idx) => (
                                                                    <li
                                                                        key={
                                                                            idx
                                                                        }
                                                                        className="mb-1"
                                                                    >
                                                                        <span className="fw-bold">
                                                                            {
                                                                                item.qty
                                                                            }
                                                                            x
                                                                        </span>{" "}
                                                                        {
                                                                            item.menu_name
                                                                        }
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ul>
                                                        <div className="d-flex justify-content-between align-items-center border-top pt-3">
                                                            <span className="text-muted small fw-semibold">
                                                                Total Tagihan
                                                            </span>
                                                            <span className="fw-bold text-dark fs-6">
                                                                Rp{" "}
                                                                {parseInt(
                                                                    order.total_amount,
                                                                ).toLocaleString(
                                                                    "id-ID",
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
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
