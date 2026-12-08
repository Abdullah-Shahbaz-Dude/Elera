import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import ReportViewer from '../components/ReportViewer';
import SubNav from '../components/SubNav';
import Disclosure from '../components/Disclosure';
import { FILMS, RS_IMAGES, THREE_RS } from '../data';

const MindSyncPage = () => {
  const [rs, setRs] = useState(0);

  return (
    <>
      <div className="phero compact">
        <img
          className="water"
          src="/assets/elara-symbol.png"
          alt=""
          style={{ left: '-14%', bottom: '-30%' }}
        />
        <div className="wrap split hero-split">
          <div>
            <div className="eyebrow">
              <img src="/assets/elara-symbol.png" alt="" />
              Elara for schools
            </div>
            <h1>Mind Sync</h1>
            <p className="lead">
              Helping schools understand neurodiversity better.
            </p>
            <p>
              Mind Sync helps school staff feel more confident supporting
              neurodiversity in the classroom, and helps the whole school
              strengthen inclusion.
            </p>
          </div>
          <div className="circ">
            <img
              src="/assets/teacher-class.jpg"
              alt="A teacher talking to a secondary class"
            />
          </div>
        </div>
      </div>

      <SubNav
        items={[
          { id: 'ms-today', label: 'Today' },
          { id: 'ms-help', label: 'How it helps' },
          { id: 'ms-how', label: 'How it works' },
          { id: 'ms-rs', label: 'The Three Rs' },
          { id: 'ms-reports', label: 'Reports' },
          { id: 'watch-talk-try', label: 'Watch, Talk, Try' },
          { id: 'ms-faq', label: 'Questions' },
        ]}
      />

      <div className="band after-hero" id="ms-today">
        <div className="wrap">
          <h2>The situation today.</h2>
          <div className="situ">
            <div className="situ-row">
              <div className="circ">
                <img src="/assets/pupil-stressed.jpg" alt="" />
              </div>
              <div className="speech">
                Many pupils who are neurodivergent, whether diagnosed or not,
                can often struggle and feel overwhelmed, and some may not even
                understand why.
              </div>
            </div>
            <div className="situ-row">
              <div className="circ">
                <img src="/assets/teacher-blackboard.jpg" alt="" />
              </div>
              <div className="speech">
                Teachers are trying their best to respond to individual needs,
                however class sizes and rising demand on teaching and learning
                can make this difficult.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="band pale" id="ms-help">
        <div className="wrap">
          <h2>How Mind Sync could help your school.</h2>
          <div className="help">
            <div>
              <div className="circ">
                <img src="/assets/n-listening.jpg" alt="" />
              </div>
              <span className="pill">Pupils feel more understood</span>
              <p>
                Neurodiverse pupils get to be met where they are, rather than
                expected to explain themselves under pressure.
              </p>
            </div>
            <div>
              <div className="circ">
                <img src="/assets/hands-up.jpg" alt="" />
              </div>
              <span className="pill">Create one shared understanding</span>
              <p>
                Staff, pupils and parents each contribute their view, so schools
                can see clearly where change is needed.
              </p>
            </div>
            <div>
              <div className="circ">
                <img src="/assets/x-calm-class.jpg" alt="" />
              </div>
              <span className="pill">More calm in the classroom</span>
              <p>
                Helping pupils and teachers understand each other better, which
                can support a calmer atmosphere in the classroom.
              </p>
            </div>
            <div>
              <div className="circ">
                <img src="/assets/pupils-globe.jpg" alt="" />
              </div>
              <span className="pill">Strengthens inclusion</span>
              <p>
                Supporting the school to build the environment and understanding
                where every voice is heard.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="band" id="ms-how">
        <div className="wrap">
          <h2>How it works.</h2>
          <div className="banner">
            <img
              src="/assets/n-computer-row.jpg"
              alt="Pupils working at computers with their teacher"
            />
          </div>
          <ol className="steps" style={{ '--n': 4 } as CSSProperties}>
            <li>
              <span className="when" aria-hidden="true">
                &nbsp;
              </span>
              <h4>Set up</h4>
              <p>
                We agree dates and choose the full report or the staff only
                version.
              </p>
            </li>
            <li>
              <span className="when">One morning</span>
              <h4>Staff assessment</h4>
              <p>
                All teaching staff complete a short assessment, ideally in
                protected time, showing what is already working well.
              </p>
            </li>
            <li>
              <span className="when">Three weeks</span>
              <h4>Pupil and parent voice</h4>
              <p>
                Selected pupils and parents complete short online surveys about
                how school feels for them.
              </p>
            </li>
            <li>
              <span className="when" aria-hidden="true">
                &nbsp;
              </span>
              <h4>Reports and learning</h4>
              <p>
                Teachers receive individual reports and access to short films
                with new ideas to try. The school receives a whole school
                report.
              </p>
            </li>
          </ol>
          <p className="note">
            This process is not about finding fault. It is about highlighting
            good practice and offering help and support if required.
          </p>
          <div
            className="review"
            style={{ marginTop: '2.4rem', marginInline: 'auto' }}
          >
            <div className="bubble">
              12
              <small>months</small>
            </div>
            <div className="box">
              <h3 style={{ marginBottom: '.4rem' }}>The review.</h3>
              <p style={{ margin: 0 }}>
                After twelve months we repeat the process, giving the school the
                data to show distance travelled: how much staff understanding
                has improved, where pupil experience has changed, and where to
                focus next.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="band pale" id="ms-rs">
        <div className="wrap">
          <h2>The Three Rs.</h2>
          <p className="lead">
            Mind Sync helps school staff work through three steps, in order,
            before they respond.
          </p>
          <div className="rs">
            <div className="rs-tabs" role="tablist" aria-label="The Three Rs">
              {['Recognise', 'Reflect', 'Respond'].map((label, i) => (
                <button
                  key={label}
                  role="tab"
                  aria-selected={rs === i}
                  onClick={() => setRs(i)}
                >
                  {label} <span>Step {i + 1}</span>
                </button>
              ))}
            </div>
            <div
              className="rs-panel faded-bg"
              role="tabpanel"
              aria-live="polite"
              style={
                {
                  '--bg': 'url(/assets/pupils-tablets.jpg)',
                } as CSSProperties
              }
            >
              <div key={rs} className="rs-swap">
                <p className="big">{THREE_RS[rs].big}</p>
                <p style={{ margin: 0 }}>{THREE_RS[rs].small}</p>
              </div>
            </div>
            <div className="circ">
              <img key={RS_IMAGES[rs]} src={RS_IMAGES[rs]} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="band" id="ms-reports">
        <div className="wrap">
          <h2>Example reports.</h2>
          <p className="lead">
            Flick through real example reports. Click a page to see it full
            size.
          </p>
          <ReportViewer setKey="ms" />
        </div>
      </div>

      <div className="band pale" id="watch-talk-try">
        <img
          className="water"
          src="/assets/elara-symbol.png"
          alt=""
          style={{ right: '-10%', bottom: '-20%' }}
        />
        <div className="wrap">
          <span className="inside">Included with Mind Sync</span>
          <h2 className="wtt-name">
            Watch<span className="c">,</span> Talk<span className="c">,</span>{' '}
            Try
          </h2>
          <p className="lead">
            Short films to support staff with ideas on managing behaviour in the
            classroom.
          </p>
          <p>
            Each film shows a familiar classroom moment and explores different
            ways of understanding and responding to it. Each one is based on a
            real situation between pupils and staff, with an idea backed by
            research.
          </p>
          <div className="wtt-trio faded">
            <div
              style={
                { '--bg': 'url(/assets/staff-laptop.jpg)' } as CSSProperties
              }
            >
              <b>Watch</b>Watch the film when it suits you, on your own or with
              your team.
            </div>
            <div
              style={
                { '--bg': 'url(/assets/parent-meeting.jpg)' } as CSSProperties
              }
            >
              <b>Talk</b>Talk it through with colleagues if you want to.
            </div>
            <div
              style={
                { '--bg': 'url(/assets/n-pupil-screen.jpg)' } as CSSProperties
              }
            >
              <b>Try</b>Try the idea in your own classroom, in your own way.
            </div>
          </div>
          <p className="note" style={{ textAlign: 'left', margin: 0 }}>
            These are ideas and suggestions, not rules. You know your pupils
            best.
          </p>
          <h3 style={{ marginTop: '2.6rem' }}>The films.</h3>
          <p>Eleven films, each about three minutes long. Watch them in any order.</p>
          <div className="films">
            {FILMS.map((f) => (
              <article className="film" key={f.num}>
                <div className="still">
                  <img src={f.img} alt="" />
                </div>
                <div className="body">
                  <span className="num">{f.num}</span>
                  <h4>{f.title}</h4>
                  <p>{f.blurb}</p>
                  <Disclosure
                    className="disclosure"
                    btnClassName="disclosure-btn"
                    summary="The situation and the idea"
                  >
                    <p>
                      <b>The situation:</b> {f.situation}
                    </p>
                    <p>
                      <b>The idea to try:</b> {f.idea}
                    </p>
                  </Disclosure>
                </div>
              </article>
            ))}
          </div>
          <p className="small" style={{ marginTop: '1.4rem' }}>
            Names and details have been changed to protect the people involved.
          </p>
        </div>
      </div>

      <div className="band" id="ms-faq">
        <div className="wrap">
          <div
            className="split"
            style={{ alignItems: 'start' }}
          >
            <div>
              <h2>Questions schools ask.</h2>
              <div className="acc">
                  <Disclosure
                    className="disclosure"
                    btnClassName="disclosure-btn"
                    summary="Who sees each teacher's report?"
                  >
                    <div className="ans">
                      <p>
                        Only the teacher. Every teacher receives their own report
                        from the assessment. It is private to them and not shared
                        with anyone else in the school. There are no comparisons
                        with colleagues and no judgements of good or bad practice.
                      </p>
                    </div>
                  </Disclosure>
                  <Disclosure
                    className="disclosure"
                    btnClassName="disclosure-btn"
                    summary="What is in the whole school report?"
                  >
                    <div className="ans">
                      <p>
                        One report, written for senior leadership and mapped to
                        the Ofsted inclusion framework. It includes an executive
                        summary for governors, an Ofsted inclusion descriptor
                        map, staff capability across six inclusion domains, pupil
                        and parent feedback, where staff, pupils and parents see
                        things differently, and a prioritised whole school action
                        plan tied to the evidence.
                      </p>
                    </div>
                  </Disclosure>
                  <Disclosure
                    className="disclosure"
                    btnClassName="disclosure-btn"
                    summary="Can we start with staff only?"
                  >
                    <div className="ans">
                      <p>
                        Yes. The full report brings together all three voices. A
                        staff only version is available for schools that start
                        with staff alone. We help you choose at the planning
                        meeting.
                      </p>
                    </div>
                  </Disclosure>
                  <Disclosure
                    className="disclosure"
                    btnClassName="disclosure-btn"
                    summary="What are the six domains in the teacher report?"
                  >
                    <div className="ans">
                      <p>
                        Understanding and knowledge; reading behaviour and
                        distress; inclusive classroom practice; reasonable
                        adjustments and environment; relationships and belonging;
                        wellbeing and support. Each is shown as Established,
                        Developing or Emerging. None of these is a pass or a fail.
                      </p>
                    </div>
                  </Disclosure>
                  <Disclosure
                    className="disclosure"
                    btnClassName="disclosure-btn"
                    summary="Does Mind Sync help with Ofsted?"
                  >
                    <div className="ans">
                      <p>
                        Yes. The whole school report is mapped to the Ofsted
                        inclusion framework, and gives evidence across inclusion,
                        curriculum and teaching, attendance and behaviour, personal
                        development and wellbeing, and leadership and governance.{' '}
                        <Link to="/inclusion">See how it maps</Link>.
                      </p>
                    </div>
                  </Disclosure>
                  <Disclosure
                    className="disclosure"
                    btnClassName="disclosure-btn"
                    summary="How is Mind Sync priced?"
                  >
                    <div className="ans">
                      <p>
                        A flat fee based on the size of your school, with no extra
                        charge per pupil. Get in touch for a quote.
                      </p>
                    </div>
                  </Disclosure>
              </div>
            </div>
            <div
              className="circ side-photo"
              style={{ marginTop: '4rem' }}
            >
              <img src="/assets/n-hands-back.jpg" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="band">
        <div className="wrap">
          <div className="cta">
            <img className="water" src="/assets/elara-symbol.png" alt="" />
            <div className="circ ctac">
              <img src="/assets/n-teacher-laptop.jpg" alt="" />
            </div>
            <div>
              <h2>Book a demo of Mind Sync.</h2>
              <p>
                We&apos;ll walk you through the reports, Watch, Talk, Try and the
                timeline.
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
};

export default MindSyncPage;
