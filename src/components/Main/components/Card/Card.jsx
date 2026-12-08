import { useContext } from "react";
import CurrentUserContext from "../../../../contexts/CurrentUserContext.js";

export default function Card(props) {
  const { card, onCardClick, onCardLike, onCardDelete } = props;
  const { name, link, isLiked, owner } = card;
  const { currentUser } = useContext(CurrentUserContext);

  // Apenas o dono do cartão pode excluí-lo
  const ownerId = typeof owner === "object" && owner !== null ? owner._id : owner;
  const isOwn = ownerId === currentUser._id;

  // Verificar se o usuário atual "curtiu" o cartão
  const cardLikeButtonClassName = `card__like-button ${
    isLiked ? "card__like-button_is-active" : ""
  }`;

  function handleClick() {
    onCardClick(card);
  }

  function handleLikeClick() {
    onCardLike(card);
  }

  function handleDeleteClick() {
    onCardDelete(card);
  }

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={handleClick}
      />
      {isOwn && (
        <button
          className="card__delete-button"
          type="button"
          aria-label="Excluir cartão"
          onClick={handleDeleteClick}
        />
      )}
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          className={cardLikeButtonClassName}
          type="button"
          aria-label="Curtir"
          onClick={handleLikeClick}
        />
      </div>
    </li>
  );
}
