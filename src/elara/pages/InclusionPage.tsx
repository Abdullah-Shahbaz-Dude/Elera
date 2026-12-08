import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';

const InclusionPage = () => (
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
            Evidencing inclusion
          </div>
          <h1 className="intro-big">
            Mind Sync and The Other Side give you clear evidence for Ofsted&apos;s
            inclusion framework and the DfE inclusive mainstream fund.
          </h1>
          <div className="gate">
            <a href="#ofsted-map">
              <b>Ofsted</b>
              <span>
                The evidence each tool gives you, area by area.
              </span>
            </a>
            <a href="#dfe">
              <b>DfE inclusion fund</b>
              <span>Ready to use in your published inclusion strategy.</span>
            </a>
          </div>
        </div>
        <div className="circ">
          <img src="/assets/computer-room.jpg" alt="Pupils in a computer room" />
        </div>
      </div>
    </div>

    <div className="band" id="ofsted-map">
      <div className="wrap">
        <h2>Evidence for Ofsted.</h2>
        <p className="lead">
          Inclusion is now an evaluation area in its own right, and inspectors
          look for it across every other area too. Here is what they are asking,
          and how each tool could help.
        </p>
        <div className="banner" style={{ marginBottom: 0 }}>
          <img
            src="/assets/classroom-wide.jpg"
            alt="A secondary school classroom"
          />
        </div>
        <div className="table-scroll">
          <table className="ev">
            <thead>
              <tr>
                <th scope="col">What they are asking</th>
                <th scope="col">
                  <span
                    className="tick"
                    style={{ background: 'var(--blue)' }}
                  />
                  How Mind Sync could help
                </th>
                <th scope="col">
                  <span
                    className="tick"
                    style={{ background: 'var(--navy)' }}
                  />
                  How The Other Side could help
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  Inclusion
                  <span className="need">
                    That you identify pupils who need extra help early, and that
                    the support works.
                  </span>
                </th>
                <td>
                  Staff capability across six inclusion domains, honest pupil
                  and parent voice, and a prioritised whole school action plan.
                </td>
                <td>
                  Barriers named by pupils themselves, including pupils with no
                  diagnosis, and patterns for groups such as pupils on the SEN
                  register.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Curriculum and teaching
                  <span className="need">
                    That teaching is adapted, and staff make well targeted
                    adjustments.
                  </span>
                </th>
                <td>
                  How often staff use inclusive approaches in lessons, and where
                  classroom practice is strong or still developing.
                </td>
                <td>
                  <span className="none">Covered by Mind Sync</span>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Attendance and behaviour
                  <span className="need">
                    That staff understand what sits behind behaviour, and adapt
                    fairly and in good time.
                  </span>
                </th>
                <td>
                  How staff read behaviour, telling apart distress, defiance and
                  overwhelm.
                </td>
                <td>
                  A record of each pupil&apos;s side, what was agreed and whether
                  it was followed up, with patterns across the school.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Personal development and wellbeing
                  <span className="need">
                    That pupils feel they belong, are listened to, and are helped
                    to manage their feelings.
                  </span>
                </th>
                <td>
                  Pupil voice on belonging and feeling understood, and staff
                  views on relationships.
                </td>
                <td>
                  What pupils say makes things harder, and the support they ask
                  for, in their own words.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Leadership and governance
                  <span className="need">
                    That leaders know their school, give staff what they need,
                    and act on what they find.
                  </span>
                </th>
                <td>
                  A gap analysis of staff knowledge and capacity, a prioritised
                  action plan, and a 12 month review to show change.
                </td>
                <td>
                  A termly report for leaders and governors, with up to three
                  priorities, each with an owner and review date.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="ev-notes">
          <div>
            <span className="sym">
              <img src="/assets/elara-symbol.png" alt="" />
            </span>
            <span>
              The Mind Sync whole school report includes a map against the Ofsted
              inclusion descriptors.
            </span>
          </div>
          <div>
            <span className="sym">
              <img src="/assets/elara-symbol.png" alt="" />
            </span>
            <span>
              The Other Side&apos;s School Insights report includes an Ofsted
              self evaluation section, mapped to the inspection toolkit. It never
              predicts a grade.
            </span>
          </div>
        </div>
        <div className="btns">
          <Link className="btn line" to="/mind-sync#ms-reports">
            See the whole school report
          </Link>
          <Link className="btn line" to="/the-other-side#tos-reports">
            See School Insights
          </Link>
        </div>
      </div>
    </div>

    <div className="band pale" id="dfe">
      <img
        className="water"
        src="/assets/elara-symbol.png"
        alt=""
        style={{ right: '-10%', top: '-15%' }}
      />
      <div className="wrap">
        <div className="split">
          <div>
            <h2>Evidence for the DfE inclusive mainstream fund.</h2>
            <p className="lead">
              To use the fund, your school needs a published inclusion strategy
              setting out the barriers pupils face, what you will do about them,
              and the outcomes you expect. Here is what they are asking, and how
              each tool could help.
            </p>
          </div>
          <div
            className="circ"
            style={{ width: 'min(280px,70%)', marginInline: 'auto' }}
          >
            <img
              src="/assets/n-teacher-talk.jpg"
              alt="A teacher talking with his class"
            />
          </div>
        </div>
        <div className="table-scroll">
          <table className="ev">
            <thead>
              <tr>
                <th scope="col">What they are asking</th>
                <th scope="col">
                  <span
                    className="tick"
                    style={{ background: 'var(--blue)' }}
                  />
                  How Mind Sync could help
                </th>
                <th scope="col">
                  <span
                    className="tick"
                    style={{ background: 'var(--navy)' }}
                  />
                  How The Other Side could help
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  1. Identify barriers across the cohort
                  <span className="need">
                    The barriers your pupils face, not only those on the SEN
                    register.
                  </span>
                </th>
                <td>
                  Barriers named by teachers, pupils and parents, not only those
                  on the SEN register.
                </td>
                <td>
                  Barriers named by pupils themselves, including pupils with no
                  diagnosis.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  2. Use evidence to choose approaches
                  <span className="need">Why you chose each activity.</span>
                </th>
                <td>
                  Which practices teachers use and which they use less, with
                  proposed priorities and the evidence behind each.
                </td>
                <td>Each priority names the guidance behind it.</td>
              </tr>
              <tr>
                <th scope="row">
                  3. Develop the strategy and consult
                  <span className="need">
                    That pupils and families helped shape the strategy, with
                    clear intended outcomes.
                  </span>
                </th>
                <td>
                  A draft statement, with the pupil and parent surveys as part of
                  consultation.
                </td>
                <td>
                  Pupil voice from every pupil who used it, and a draft
                  statement.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  4. Deliver and monitor
                  <span className="need">
                    That activities are happening and being checked.
                  </span>
                </th>
                <td>
                  How supported teachers feel, and staff feedback on Watch, Talk,
                  Try.
                </td>
                <td>
                  Each term: conversations held, and whether agreed changes were
                  followed up.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  5. Evaluate and sustain
                  <span className="need">
                    From 2027, a review of what changed in the previous year.
                  </span>
                </th>
                <td>
                  A baseline for every measure, and the 12 month repeat to show
                  change.
                </td>
                <td>A baseline for every measure, compared term by term.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div
          className="split"
          style={{ alignItems: 'start', marginTop: '3rem' }}
        >
          <div
            className="box faded-box"
            style={
              {
                '--bg': 'url(/assets/x-class-seated.jpg)',
              } as CSSProperties
            }
          >
            <h3 style={{ marginBottom: '.6rem' }}>
              Matched to the seven principles.
            </h3>
            <p>
              The Mind Sync whole school report matches its findings to each of
              the DfE&apos;s seven principles, with possible activities and how
              you would know at review. The Other Side labels each suggested
              activity with the principle it sits under.
            </p>
          </div>
          <div
            className="box faded-box"
            style={
              {
                '--bg': 'url(/assets/x-desk-work.jpg)',
              } as CSSProperties
            }
          >
            <h3 style={{ marginBottom: '.6rem' }}>
              A draft statement, ready to complete.
            </h3>
            <p>
              Both reports give you a draft statement covering barriers,
              activities and intended outcomes, using your own figures. Your
              school completes the costs, checks eligibility and approves it.
            </p>
          </div>
        </div>
        <p className="small" style={{ marginTop: '2rem' }}>
          Elara does not set your allocation or decide what is eligible. Your
          business manager and governors decide that against the conditions of
          grant. Elara is not connected to, or endorsed by, Ofsted or the
          Department for Education.
        </p>
      </div>
    </div>

    <div className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="cta">
          <img className="water" src="/assets/elara-symbol.png" alt="" />
          <div>
            <h2>Book a demo.</h2>
            <p>
              We&apos;ll show you how Mind Sync and The Other Side map to Ofsted
              and the DfE.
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

export default InclusionPage;
