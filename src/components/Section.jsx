import Card from "./Card";

function Section({ id, title, desc, data }) {
  return (
    <section className="category" id={id}>
      <h2>{title}</h2>

      <p className="section-desc">
        {desc}
      </p>

      <div className="cards">
        {data.map((item, index) => (
          <Card key={index} item={item} />
        ))}
      </div>
    </section>
  );
}

export default Section;