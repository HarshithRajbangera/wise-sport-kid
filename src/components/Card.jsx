function Card({ item }) {
  return (
    <div className="card">

      <span className="badge">
        {item.badge}
      </span>

      {item.type === "video" ? (
        <div className="video">
          <iframe
            src={item.url}
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <div className="embed-box">
          <img src={item.image} alt="" />
        </div>
      )}

      <h3>{item.title}</h3>

      {item.description && (
        <p>{item.description}</p>
      )}

      {item.price && (
        <div className="price">
          {item.price}
        </div>
      )}

      {item.buy && (
        <a
          href={item.buy}
          className="buy-btn"
          target="_blank"
        >
          Buy Now
        </a>
      )}
    </div>
  );
}

export default Card;