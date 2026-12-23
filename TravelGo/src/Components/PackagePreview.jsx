import Reveal from "./Reveal";
import "../Styles/PackagePreview.css";

// Temporary sample data
const sample = [
  { id: 1, name: "Maldives Private Escape", duration: "5 days, 4 nights", price: "$1,899", description: "Overwater villa, lagoon dining and unhurried days.", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80" },
  { id: 2, name: "Swiss Alpine Journey", duration: "7 days, 6 nights", price: "$2,499", description: "Scenic railways, lake towns and mountain stays.", image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80" },
  { id: 3, name: "Tokyo After Dark", duration: "6 days, 5 nights", price: "$2,199", description: "Neon districts, fine dining and hidden corners.", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80" },
];

function PackageCard({ name, duration, price, description, image, alt }) {
  return (
    <article className="pack">
      <img src={image} alt={alt || name} loading="lazy" />
      <div className="pack__body">
        <h3>{name}</h3>
        <p>{description}</p>
        <p className="pack__meta"><span>{duration}</span><strong>From {price}</strong></p>
        <a href="/booking" className="btn">Book this journey</a>
      </div>
    </article>
  );
}

function PackagePreview({ packages = sample, Card = PackageCard }) {
  return (
    <section className="section section--teal">
      <Reveal><h2>Journeys, thoughtfully composed</h2></Reveal>
      <div className="pack__list">
        {packages.slice(0, 3).map((p) => (
          <Reveal key={p.id}><Card {...p} /></Reveal>
        ))}
      </div>
      <a href="/packages" className="btn">View All Packages</a>
    </section>
  );
}
export default PackagePreview;
