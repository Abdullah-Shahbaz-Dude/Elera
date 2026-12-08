import { Link } from 'react-router-dom';

const WhyPage = () => (
  <>
    <div className="soon wrap">
      <div>
        <div className="circ">
          <img src="/assets/elara-symbol.png" alt="" />
        </div>
        <h1 style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Why Elara was created.
        </h1>
        <p className="lead" style={{ marginInline: 'auto' }}>
          Our story is coming soon.
        </p>
        <div className="btns" style={{ justifyContent: 'center' }}>
          <Link className="btn line" to="/">
            Back to home
          </Link>
        </div>
      </div>
    </div>
    <div className="band">
      <div className="wrap">
        <div className="cta">
          <img className="water" src="/assets/elara-symbol.png" alt="" />
          <div>
            <h2>Book a demo.</h2>
            <p>
              See Mind Sync, Watch, Talk, Try and The Other Side in a short demo.
            </p>
          </div>
          <Link className="btn light" to="/contact">
            Book a demo
          </Link>
        </div>
      </div>
    </div>
  </>
);

export default WhyPage;
