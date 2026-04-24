import "./EachCard.css";
export const EachCard = ({ items }) => {
  const { id, name, ki, maxKi, race, image } = items;

  return (
    <>
      <div className="cardstyle">
        <div className="imagecard">
          <img src={image} alt={name} />
          <p>{id}</p>
          <p>{name}</p>
          <p>{ki}</p>
          <p>{maxKi}</p>
          <p>{race}</p>
        </div>
      </div>
    </>
  );
};
