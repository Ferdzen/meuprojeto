import React from "react";

const FooterComponent: React.FC = () => {
  return (
    <nav className="navbar navbar-dark bg-danger fixed-bottom app-footer">
      <div className="container-fluid d-flex justify-content-center align-items-center">
        <p className="mb-0 text-center">
          <strong>DungeonTable</strong> — Criado por @Ferdzen © {new Date().getFullYear()}
        </p>
      </div>
    </nav>
  );
};

export default FooterComponent;
