import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import DashboardBuyer from "./pages/DashboardBuyer";
import DashboardSeller from "./pages/DashboardSeller";
import AddModifierGroup from "./pages/AddModifiersGroup";
import AddMenu from "./pages/AddMenu";
import EditMenu from "./pages/EditMenu";
import EditModifierGroup from "./pages/EditModifiersGroup";
import DashboardAdmin from "./pages/DashboardAdmin";
import MakeOrder from "./pages/MakeOrder";
import Profile from "./pages/Profile";
import Register from "./pages/Register";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/buyer" element={<DashboardBuyer />} />
            <Route path="/seller" element={<DashboardSeller />} />
            <Route path="/seller/add-modifier" element={<AddModifierGroup />} />
            <Route path="/seller/add-menu" element={<AddMenu />} />
            <Route path="/seller/edit-menu/:id" element={<EditMenu />} />
            <Route
                path="/seller/edit-modifier/:id"
                element={<EditModifierGroup />}
            />
            <Route path="/admin" element={<DashboardAdmin />} />
            <Route path="/buyer/order/:id" element={<MakeOrder />} />
            <Route path="/users/:id" element={<Profile />} />
            <Route path="/register" element={<Register />} />
        </Routes>
    );
}

export default App;
