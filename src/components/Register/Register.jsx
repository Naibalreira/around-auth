import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register({ onRegister }) {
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
    onRegister({ email, password });
  }

  return (
    <section className="auth">
      <h1 className="auth__title">Inscrever-se</h1>
      <form className="auth__form" name="register" onSubmit={handleSubmit}>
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
          autoComplete="new-password"
          required
          value={password}
          onChange={handlePasswordChange}
        />
        <button className="auth__button" type="submit">
          Inscrever-se
        </button>
      </form>
      <p className="auth__text">
        Já é um membro?{" "}
        <Link className="auth__link" to="/signin">
          Faça o login aqui!
        </Link>
      </p>
    </section>
  );
}
