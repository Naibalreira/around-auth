export default function RemoveCard(props) {
  const { card, onConfirm } = props;

  function handleSubmit(e) {
    e.preventDefault();

    onConfirm(card);
  }

  return (
    <form
      className="popup__form"
      id="remove-card-form"
      name="confirm-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <button className="popup__button" type="submit">
        Sim
      </button>
    </form>
  );
}
