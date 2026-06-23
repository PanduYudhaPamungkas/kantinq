import React from "react";

export default function Footer() {
    return (
        <footer className="bg-white text-center py-3 mt-auto border-top shadow-sm">
            <div className="container">
                <span className="text-muted small fw-medium">
                    &copy; {new Date().getFullYear()}{" "}
                    <span className="text-primary fw-bold">KantinQ</span> -
                    Sistem Manajemen Kantin Modern. All rights reserved.
                </span>
            </div>
        </footer>
    );
}
