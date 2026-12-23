import { Compass, Gem, Headset, Map } from "lucide-react";
import Reveal from "./Reveal";
import "../Styles/WhyChooseUs.css";

const reasons = [
  [Gem, "Exclusive Destinations", "Remarkable places chosen with care."],
  [Compass, "Curated Experiences", "Moments shaped around your interests."],
  [Map, "Expert Travel Planning", "Every detail arranged before you leave."],
  [Headset, "Exceptional Support", "Help before and during your journey."],
];

function WhyChooseUs() {
  return (
    <section className="section">
      <Reveal><h2>Why Choose TravelGo</h2></Reveal>
      <div className="why">
        {reasons.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * 0.1} className="why__item">
            <Icon aria-hidden="true" size={32} strokeWidth={1.25} />
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export default WhyChooseUs;
