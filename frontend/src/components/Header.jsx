import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const LOGO_URL =
  "https://images.vexels.com/media/users/3/202255/isolated/preview/a095b3fe28f3c9febbf176089e2d7e08-pegada-de-cachorro-com-osso-de-coracao-rosa-plana.png";

  export function Header() {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("userEmail");

    if (token && email) {
      const nameFromEmail = email.split("@")[0];
      setUserName(nameFromEmail);
    } else {
      setUserName("");
    }
  }, [location]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    setUserName("");
    navigate("/login");
  }

  return (
    <header className="main-header">
      <div className="header-left">
        <img src={LOGO_URL} alt="Logo pet" className="logo" />
        <span className="site-title">Enciclopet</span>
      </div>

      <div className="header-right">
        <a
          className="header-link-api"
          href="https://docs.thedogapi.com/"
          target="_blank"
        >
          TheDogAPI
        </a>
        <span className="greeting">
          {isLoggedIn && userName ? `Seja bem-vindo, ${userName}!` : ""}
        </span>

        {isLoggedIn && (
          <button
            className="btn btn-danger header-logout"
            onClick={handleLogout}
          > Logout
          </button>
        )}
      </div>
    </header>
  );
}