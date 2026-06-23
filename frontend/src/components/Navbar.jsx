import React from "react";
import logo from "../assets/logo.png";

export default function Navbar({ title = "KantinQ", rightContent }) {
    return (
        <nav className="navbar navbar-dark bg-primary shadow-sm sticky-top py-2">
            <div className="container-fluid px-4">
                <div
                    className="navbar-brand d-flex align-items-center mb-0"
                    style={{ cursor: "pointer" }}
                >
                    <div
                        className="bg-white rounded-circle d-flex justify-content-center align-items-center me-2 shadow-sm"
                        style={{ width: "40px", height: "40px" }}
                    >
                        <img
                            src={logo}
                            alt="Logo KantinQ"
                            style={{
                                width: "30px",
                                height: "30px",
                                objectFit: "contain",
                            }}
                        />
                    </div>
                    <span className="font-brand fs-4 mb-0">{title}</span>
                </div>

                <div>{rightContent}</div>
            </div>
        </nav>
    );
}
