import React from "react";

const Header = ({ headerDescription, children, buttons = [] }) => {
  return (
    <div>
      <nav className="navbar-container navbar-default">
        <div className="container-fluid">
          <div className="navbar-header">
            <p className="navbar-headerText">{headerDescription}</p>
            <form
              className="navbar-button-container"
              onSubmit={(e) => e.preventDefault()}
            >
              {children}
              <div style={{ display: "flex", gap: "10px" }}>
                {buttons.map((button, index) => (
                  <button
                    key={index}
                    type={button.type || "button"}
                    className="continue-btn"
                    style={{
                      margin: "0px",
                      backgroundColor: button.bgColor || "#5BC0DE",
                      width: "100%",
                      minWidth: button.minWidth || "100px",
                      fontSize: "20px",
                      ...button.style,
                    }}
                    onClick={button.onClick}
                  >
                    {button.text}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
