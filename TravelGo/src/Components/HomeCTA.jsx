import Reveal from "./Reveal";
import "../Styles/HomeCTA.css";

function HomeCTA() {
  return (
    <section className="cta">
      <img src="https://i.pinimg.com/736x/16/16/0e/16160e639e986be3679a13842d839a48.jpg" alt="Open road leading into a dramatic landscape" loading="lazy" />
      <Reveal className="cta__content">
        <h2>Your Next Extraordinary Journey Begins Here.</h2>
        <a href="/packages" className="btn btn--gold">Explore Packages</a>
      </Reveal>
    </section>
  );
}
export default HomeCTA;
