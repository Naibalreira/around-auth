export default function Popup(props) {
  // children é o conteúdo do pop-up
  const { onClose, title, children } = props;

  return (
    <div className={`popup ${!title ? "popup_type_image" : ""}`}>
      <div
        className={`popup__content ${
          !title ? "popup__content_content_image" : ""
        }`}
      >
        <button
          className="popup__close"
          type="button"
          aria-label="Fechar"
          onClick={onClose}
        />
        {title && <h2 className="popup__title">{title}</h2>}
        {children}
      </div>
    </div>
  );
}
