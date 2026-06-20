import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

import yoga from "./data/yoga.json";
import shopping from "./data/shopping.json";
import facts from "./data/facts.json";

import "./App.css";

function App() {
  return (
    <>
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <Navbar />

      <Hero />

      <Section
        id="yoga"
        title="🧘 Yoga for Children"
        desc="Fun yoga exercises helping kids improve flexibility, focus and mindfulness."
        data={yoga}
      />

      <Section
        id="shopping"
        title="🛍 Sports Shopping"
        desc="Discover quality sports gear."
        data={shopping}
      />

      <Section
        id="facts"
        title="🏅 Did You Know?"
        desc="Amazing sports facts."
        data={facts}
      />

      <section id="about" className="about">
        <h2>About Sports Hub</h2>

        <p>
          Sports Hub brings educational and inspiring sports content together
          through immersive YouTube Shorts experiences.
          <br />
          <br />
          ✔ Fitness Tips
          <br />
          ✔ Athlete Stories
          <br />
          ✔ Sports Skills
          <br />
          ✔ Healthy Lifestyle
        </p>
      </section>

      <Footer />

      <ScrollTop />
    </>
  );
}

export default App;