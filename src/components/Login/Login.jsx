import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    onLogin({ email, password });
  }

  return (
    <section className="auth">
      <h1 className="auth__title">Entrar</h1>
      <form className="auth__form" name="login" onSubmit={handleSubmit}>
        <input
          className="auth__input"
          type="email"
          name="email"
          placeholder="E-mail"
          autoComplete="email"
          required
          value={email}
          onChange={handleEmailChange}
        />
        <input
          className="auth__input"
          type="password"
          name="password"
          placeholder="Senha"
          autoComplete="current-password"
          required
          value={password}
          onChange={handlePasswordChange}
        />
        <button className="auth__button" type="submit">
          Entrar
        </button>
      </form>
      <p className="auth__text">
        Ainda não é membro?{" "}
        <Link className="auth__link" to="/signup">
          Inscreva-se aqui!
        </Link>
      </p>
    </section>
  );
}
