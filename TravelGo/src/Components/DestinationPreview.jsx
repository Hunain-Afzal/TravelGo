import Reveal from "./Reveal";
import "../Styles/DestinationPreview.css";

// Temporary sample data
const sample = [
  { id: 1, name: "Santorini, Greece", description: "Whitewashed villages above a deep blue caldera.", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80" },
  { id: 2, name: "Bali, Indonesia", description: "Temples, rice terraces and warm coastlines.", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80" },
  { id: 3, name: "Kyoto, Japan", description: "Quiet shrines and lantern-lit old streets.", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80" },
  { id: 4, name: "Dubai, UAE", description: "A bold skyline beside golden desert.", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80" },
  { id: 5, name: "Paris, France", description: "Art, cafés and evenings by the Seine.", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80" },
];

function DestinationCard({ name, description, image, alt }) {
  return (
    <article className="dest__card">
      <img src={image} alt={alt || name} loading="lazy" />
      <div><h3>{name}</h3><p>{description}</p></div>
    </article>
  );
}

// Integration: pass Member 2's data and, optionally, card component
function DestinationPreview({ destinations = sample, Card = DestinationCard }) {
  return (
    <section className="section">
      <Reveal><h2>Places that stay with you</h2></Reveal>
      <div className="dest__grid">
        {destinations.slice(0, 5).map((d, i) => (
          <Reveal key={d.id} delay={(i % 3) * 0.1}><Card {...d} /></Reveal>
        ))}
      </div>
      <a href="/destinations" className="btn">View All Destinations</a>
    </section>
  );
}
export default DestinationPreview;
