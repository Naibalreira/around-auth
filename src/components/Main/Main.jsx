import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext.js";
import Card from "./components/Card/Card.jsx";
import Popup from "./components/Popup/Popup.jsx";
import NewCard from "./components/Popup/components/NewCard/NewCard.jsx";
import EditProfile from "./components/Popup/components/EditProfile/EditProfile.jsx";
import EditAvatar from "./components/Popup/components/EditAvatar/EditAvatar.jsx";
import ImagePopup from "./components/Popup/components/ImagePopup/ImagePopup.jsx";
import RemoveCard from "./components/Popup/components/RemoveCard/RemoveCard.jsx";

export default function Main(props) {
  const {
    cards,
    popup,
    onOpenPopup,
    onClosePopup,
    onCardLike,
    onCardDelete,
    onAddPlaceSubmit,
  } = props;
  const { currentUser } = useContext(CurrentUserContext);

  const newCardPopup = {
    title: "Novo local",
    children: <NewCard onAddPlaceSubmit={onAddPlaceSubmit} />,
  };
  const editProfilePopup = { title: "Editar perfil", children: <EditProfile /> };
  const editAvatarPopup = {
    title: "Alterar a foto do perfil",
    children: <EditAvatar />,
  };

  function handleCardClick(card) {
    onOpenPopup({ children: <ImagePopup card={card} /> });
  }

  function handleCardDeleteClick(card) {
    onOpenPopup({
      title: "Tem certeza?",
      children: <RemoveCard card={card} onConfirm={onCardDelete} />,
    });
  }

  return (
    <main className="content">
      <section className="profile">
        <button
          className="profile__avatar-button"
          type="button"
          aria-label="Alterar foto do perfil"
          onClick={() => onOpenPopup(editAvatarPopup)}
        >
          <img
            className="profile__avatar"
            src={currentUser.avatar}
            alt="Foto de perfil"
          />
        </button>
        <div className="profile__info">
          <div className="profile__name-row">
            <h1 className="profile__name">{currentUser.name}</h1>
            <button
              className="profile__edit-button"
              type="button"
              aria-label="Editar perfil"
              onClick={() => onOpenPopup(editProfilePopup)}
            />
          </div>
          <p className="profile__description">{currentUser.about}</p>
        </div>
        <button
          className="profile__add-button"
          type="button"
          aria-label="Adicionar novo local"
          onClick={() => onOpenPopup(newCardPopup)}
        />
      </section>

      <section className="cards" aria-label="Lugares">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              onCardClick={handleCardClick}
              onCardLike={onCardLike}
              onCardDelete={handleCardDeleteClick}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup onClose={onClosePopup} title={popup.title}>
          {popup.children}
        </Popup>
      )}
    </main>
  );
}
