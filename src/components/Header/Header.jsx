import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.svg";

export default function Header({ isLoggedIn, email, onSignOut }) {
  const location = useLocation();

  function renderNavigation() {
    if (isLoggedIn) {
      return (
        <div className="header__nav">
          <p className="header__email">{email}</p>
          <button className="header__button" type="button" onClick={onSignOut}>
            Sair
          </button>
        </div>
      );
    }

    if (location.pathname === "/signup") {
      return (
        <Link className="header__link" to="/signin">
          Faça o login
        </Link>
      );
    }

    return (
      <Link className="header__link" to="/signup">
        Inscrever-se
      </Link>
    );
  }

  return (
    <header className="header">
      <img className="header__logo" src={logo} alt="Logotipo Ao Redor dos EUA" />
      {renderNavigation()}
    </header>
  );
}
