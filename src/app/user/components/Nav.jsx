import { useState, useEffect, useRef } from "react";
import "../styles/Nav.css";

export default function Nav({ screen, setScreen, user }) {
  const [open, setOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const initials = user
    ? `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase()
    : "HT";

  const links = [
    { id: "home",      label: "Trang chủ" },
    { id: "library",   label: "Thư viện Lịch sử" },
    { id: "workspace", label: "Sáng tạo" },
  ];

  function go(dest) {
    setOpen(false);
    setScreen(dest);
  }

  return (
    <nav className="nav">
      <div className="nav__logo" onClick={() => setScreen("home")}>
        Sử<span>Ký</span> AI
      </div>

      <div className="nav__links">
        {links.map((l) => (
          <button
            key={l.id}
            className={`nav__btn ${screen === l.id ? "nav__btn--active" : ""}`}
            onClick={() => setScreen(l.id)}
          >
            {l.label}
          </button>
        ))}
        { <button
          className={`nav__btn nav__btn--admin ${screen === "admin" ? "nav__btn--active" : ""}`}
          onClick={() => setScreen("admin")}
        >
          ⚙ Admin
        </button> }
      </div>

      <div className="nav__user" ref={dropRef}>
        <div className="nav__avatar" onClick={() => setOpen((v) => !v)}>
          {initials}
        </div>

        {open && (
          <div className="nav__dropdown">
            <div className="nav__dropdown-header">
              <div className="nav__dropdown-avatar">{initials}</div>
              <div>
                <div className="nav__dropdown-name">
                  {user ? `${user.firstName} ${user.lastName}` : "Hoàng Tuấn"}
                </div>
                <div className="nav__dropdown-email">
                  {user?.email ?? "hoang.tuan@gmail.com"}
                </div>
              </div>
            </div>

            <div className="nav__dropdown-items">
              <button className="nav__dropdown-item" onClick={() => go("profile")}>
                <span className="nav__dropdown-item__icon">👤</span>
                Thông tin người dùng
              </button>

              <div className="nav__dropdown-divider" />

              <button
                className="nav__dropdown-item nav__dropdown-item--danger"
                onClick={() => { setOpen(false); alert("Đã đăng xuất!"); }}
              >
                <span className="nav__dropdown-item__icon">🚪</span>
                Đăng xuất
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}