import successIcon from "../../images/success.svg";
import errorIcon from "../../images/error.svg";

export default function InfoTooltip({ isOpen, isSuccess, onClose }) {
  if (!isOpen) {
    return null;
  }

  const message = isSuccess
    ? "Vitória! Você precisa se registrar."
    : "Ops, algo saiu deu errado! Por favor, tente novamente.";

  return (
    <div className="popup">
      <div className="popup__content popup__content_type_tooltip">
        <button
          className="popup__close"
          type="button"
          aria-label="Fechar"
          onClick={onClose}
        />
        <img
          className="popup__tooltip-icon"
          src={isSuccess ? successIcon : errorIcon}
          alt={isSuccess ? "Registro bem-sucedido" : "Erro no registro"}
        />
        <p className="popup__tooltip-text">{message}</p>
      </div>
    </div>
  );
}
