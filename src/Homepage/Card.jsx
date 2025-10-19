import './Card.css';

function Card(props) {
  return (
    <div className="card">
      <div className="image">
        <img src={props.image} alt={props.title} />
      </div>
      <h3>{props.title}</h3>
      <p className="description">{props.description}</p>
      <p className="author">⭐ 5 {props.author}</p>
    </div>
  );
}

export default Card;
