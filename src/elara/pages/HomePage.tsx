import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import HeroVideo from '../components/HeroVideo';

const HomePage = () => (
  <>
    <div className="hero">
      <HeroVideo />
      <div className="wrap">
        <h1 className="strap">
          Psychology informed tools for building inclusive schools
        </h1>
      </div>
    </div>

    <div className="band pale">
      <img
        className="water"
        src="/assets/elara-symbol.png"
        alt=""
        style={{ right: '-8%', top: '-20%' }}
      />
      <div className="wrap split intro-split">
        <div>
          <h2>
            Staff and pupils can experience the same moment differently.
          </h2>
          <p className="lead">
            What looks like defiance or a difficult moment to a teacher could be
            overwhelm for a pupil.
          </p>
          <p>
            Elara builds tools, grounded in psychology and evidence based good
            practice, to help pupils and staff understand each other better.
            Find out more about each one below.
          </p>
        </div>
        <div className="duo">
          <div className="circ">
            <img
              src="/assets/teacher-standing.jpg"
              alt="A teacher in a classroom"
            />
          </div>
          <div className="circ">
            <img
              src="/assets/overwhelm-board.jpg"
              alt="A pupil with his head in his hands at the whiteboard"
            />
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="choices">
          <Link className="choice" to="/mind-sync">
            <div className="circ">
              <img src="/assets/n-teacher-board.jpg" alt="" />
            </div>
            <h3>Mind Sync</h3>
            <span className="pill">Explore Mind Sync</span>
          </Link>
          <Link className="choice" to="/the-other-side">
            <div className="circ">
              <img src="/assets/n-map-table.jpg" alt="" />
            </div>
            <h3>The Other Side</h3>
            <span className="pill">Explore The Other Side</span>
          </Link>
          <Link className="choice" to="/inclusion">
            <div className="circ">
              <img src="/assets/n-class-bright.jpg" alt="" />
            </div>
            <h3>Helping your inclusion strategy</h3>
            <span className="pill">See how we help</span>
          </Link>
        </div>
      </div>
    </div>

    <div className="band">
      <div className="wrap split">
        <div>
          <span className="inside">Included with Mind Sync</span>
          <h2 className="wtt-name">
            Watch<span className="c">,</span> Talk<span className="c">,</span>{' '}
            Try
          </h2>
          <p className="lead">
            Short films about everyday classroom moments, each offering an idea
            to try.
          </p>
          <div
            className="wtt-trio faded small"
            style={{ margin: '1.4rem 0 1.6rem' }}
          >
            <div style={{ '--bg': 'url(/assets/home-watch.jpg)' } as CSSProperties}>
              <b>Watch</b>On your own or with your team.
            </div>
            <div style={{ '--bg': 'url(/assets/home-talk.jpg)' } as CSSProperties}>
              <b>Talk</b>With colleagues, if you want to.
            </div>
            <div style={{ '--bg': 'url(/assets/home-try.jpg)' } as CSSProperties}>
              <b>Try</b>In your own classroom, your own way.
            </div>
          </div>
          <div className="btns" style={{ marginTop: 0 }}>
            <Link className="btn" to="/mind-sync#watch-talk-try">
              Learn about Watch, Talk, Try
            </Link>
          </div>
        </div>
        <div className="wtt-player">
          <img
            src="/assets/wtt-player.jpg"
            alt="A still from the film The Three Second Pause, with a play button"
          />
        </div>
      </div>
    </div>

    <div className="band navy quote">
      <div className="wrap">
        <q>The world needs all kinds of minds</q>
        <cite>Dr Temple Grandin, TED2010</cite>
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

export default HomePage;
