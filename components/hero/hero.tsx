import './styles/hero.css';
import BackgroundSliderComponent from '../../components/background-slider/background-slider';

export default function Hero() {
  return (
    <section className="wrap hero">
      <BackgroundSliderComponent />
      <div className="content">
        <p className="eyebrow">● APRENDE ESPAÑOL · A PRACTICAL GUIDE</p>
        <h1>
          Speak Spanish
          <br />
          sooner.
          <br />
          <i>Not someday.</i>
        </h1>
        <p className="lede">
          Five powerful habits to help you understand more, speak confidently,
          and make every minute count.
        </p>
        <a className="button" href="#methods">
          Explore the five ways ↓
        </a>
        <small>Start with just 20 minutes a day.</small>
      </div>
      <div className="art" aria-hidden="true">
        <div className="papel">
          {[0, 1, 2, 3, 4].map((n) => (
            <span key={n} />
          ))}
        </div>
        <div className="sun" />
        <div className="agave">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="book">
          <span>MÉXICO / 01</span>
          <strong>
            <span>¡</span>Hola<span>!</span>
          </strong>
          <span>
            SPANISH
            <br />
            IN REAL LIFE
          </span>
        </div>
        <div className="bubble first">¿Qué tal?</div>
        <div className="bubble second">¡Muy bien!</div>
        <div className="spark">✳</div>
      </div>
    </section>
  );
}
