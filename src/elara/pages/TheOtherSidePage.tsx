import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import ReportViewer from '../components/ReportViewer';
import SubNav from '../components/SubNav';
import Disclosure from '../components/Disclosure';

const SYM = (
  <span className="sym">
    <img src="/assets/elara-symbol.png" alt="" />
  </span>
);

const TheOtherSidePage = () => (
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
            The Other Side by Elara
          </div>
          <h1>The Other Side</h1>
          <p className="lead">
            Practical solutions for pupils and staff after difficult moments.
          </p>
          <p>
            The Other Side is an online tool that a pupil completes after being
            asked to leave a lesson, or after another incident in school.
          </p>
        </div>
        <div className="circ">
          <img
            src="/assets/pupil-teacher-talk.jpg"
            alt="A pupil and a member of staff talking"
          />
        </div>
      </div>
    </div>

    <SubNav
      items={[
        { id: 'tos-today', label: 'Today' },
        { id: 'tos-help', label: 'How it helps' },
        { id: 'tos-how', label: 'How it works' },
        { id: 'tos-lundy', label: 'Lundy model' },
        { id: 'tos-reports', label: 'What people see' },
        { id: 'tos-safe', label: 'Safe & secure' },
        { id: 'tos-faq', label: 'Questions' },
      ]}
    />

    <div className="band after-hero" id="tos-today">
      <div className="wrap">
        <h2>The situation today.</h2>
        <div className="situ">
          <div className="situ-row">
            <div className="circ">
              <img src="/assets/x-girl-corridor.jpg" alt="" />
            </div>
            <div className="speech">
              After an incident, pupils are often asked to explain themselves
              while they are still upset. Many find it hard to find the words,
              and some do not fully understand what happened or why.
            </div>
          </div>
          <div className="situ-row">
            <div className="circ">
              <img src="/assets/x-teacher-hall.jpg" alt="" />
            </div>
            <div className="speech">
              Staff want to hear the pupil&apos;s side, but time is short.
              Conversations often happen in a corridor or at the end of a busy
              day, and the same problems keep coming back.
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="band pale" id="tos-help">
      <div className="wrap">
        <h2>How The Other Side can help.</h2>
        <p className="lead">
          It aims to support these difficult moments by helping:
        </p>
        <div className="help">
          <div>
            <div className="circ">
              <img src="/assets/one-to-one.jpg" alt="" />
            </div>
            <span className="pill">Pupils feel heard</span>
            <p>
              They tell their side in their own words, once they are calm.
            </p>
          </div>
          <div>
            <div className="circ">
              <img src="/assets/x-teacher-kneel.jpg" alt="" />
            </div>
            <span className="pill">Calmer conversations</span>
            <p>
              Staff get a guide to help them understand the pupil and lead the
              talk.
            </p>
          </div>
          <div>
            <div className="circ">
              <img src="/assets/x-teacher-laptop-group.jpg" alt="" />
            </div>
            <span className="pill">Both sides understand each other</span>
            <p>
              Pupils think about the staff member&apos;s side, and staff think
              about the pupil&apos;s.
            </p>
          </div>
          <div>
            <div className="circ">
              <img src="/assets/x-bright-class.jpg" alt="" />
            </div>
            <span className="pill">Whole school change</span>
            <p>
              Each term, leaders see themes and trends they can address across
              the school.
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className="band" id="tos-how">
      <div className="wrap">
        <h2>How it works.</h2>
        <ol className="steps" style={{ '--n': 5 } as CSSProperties}>
          <li>
            <h4>Set up</h4>
            <p>A member of staff enters what happened, where and when.</p>
            <img
              className="shot"
              src="/assets/tos-laptops.jpg"
              alt="Pupils working on laptops"
            />
          </li>
          <li>
            <h4>Tell their side</h4>
            <p>
              The pupil answers the questions on a tablet, laptop or phone, with
              help at every step.
            </p>
            <img
              className="shot"
              src="/assets/tos-step-question.jpg"
              alt="A question screen"
            />
          </li>
          <li>
            <h4>Get ready</h4>
            <p>
              The pupil reads their Ready to Talk guide. The member of staff
              reads the Staff Support Guide.
            </p>
            <img
              className="shot"
              src="/assets/tos-step-talk.jpg"
              alt="The Ready to Talk guide"
            />
          </li>
          <li>
            <h4>Talk it through</h4>
            <p>
              A named member of staff talks it through with the pupil, and they
              agree next steps together.
            </p>
            <img
              className="shot"
              src="/assets/tos-highfive.jpg"
              alt="A pupil and teacher high five"
            />
          </li>
          <li>
            <h4>Review</h4>
            <p>
              Each term, leaders use the School Insights report to spot patterns
              and plan changes.
            </p>
            <img
              className="shot"
              src="/assets/tos-step-insights.jpg"
              alt="The School Insights report"
            />
          </li>
        </ol>
        <p className="note">
          This is not about blame. It is about understanding what happened from
          both sides, to help stop the same thing happening again.
        </p>
      </div>
    </div>
    <div className="band pale" id="tos-lundy">
      <div className="wrap split">
        <div>
          <h2>Space, Voice, Audience, Influence.</h2>
          <p className="lead">
            The Other Side follows the Lundy model of pupil voice, so every
            pupil has:
          </p>
          <div className="lundy">
            <div>
              <span className="tag">Space</span>
              <span>a calm, private place to tell their side.</span>
            </div>
            <div>
              <span className="tag">Voice</span>
              <span>
                the chance to say it in their own words, with help to find them.
              </span>
            </div>
            <div>
              <span className="tag">Audience</span>
              <span>
                a clear answer to who will read it, and a choice about who else
                can.
              </span>
            </div>
            <div>
              <span className="tag">Influence</span>
              <span>
                a conversation where what they say shapes what happens next.
              </span>
            </div>
          </div>
        </div>
        <div
          className="circ"
          style={{ width: 'min(380px,85%)', marginInline: 'auto' }}
        >
          <img src="/assets/pupil-laptop.jpg" alt="" />
        </div>
      </div>
    </div>
    <div className="band" id="tos-reports">
      <div className="wrap">
        <h2>What the pupil sees.</h2>
        <p className="lead">
          The pupil answers questions about what happened, in their own words,
          then receives a guide to help them get ready to talk.
        </p>
        <ul className="ticks">
          <li>
            {SYM}A short welcome guide shows how everything works before the
            questions start.
          </li>
          <li>
            {SYM}Every question and answer can be read aloud with Listen. A calm
            screen is there if they need a break.
          </li>
          <li>
            {SYM}Pupils can pick more than one answer, and ideas to start help
            when they are not sure what to write.
          </li>
          <li>
            {SYM}A &quot;Why are we asking this?&quot; link explains the reason
            for every question.
          </li>
          <li>
            {SYM}&quot;Did you know?&quot; tips match each answer they choose,
            with examples from everyday life.
          </li>
          <li>
            {SYM}An &quot;I need help&quot; button on every screen tells a member
            of staff straight away.
          </li>
          <li>
            {SYM}If a pupil writes something worrying, the questions pause until
            a member of staff enters their PIN.
          </li>
          <li>
            {SYM}Before sending, pupils check their answers and can change
            anything.
          </li>
        </ul>
        <div className="pupil-shots">
          <div>
            <img
              className="frame"
              src="/assets/tos-welcome.jpg"
              alt="Welcome to The Other Side screen, with quick tips before the questions start"
            />
          </div>
          <div>
            <img
              className="frame"
              src="/assets/tos-tips.jpg"
              alt="Did you know? tips matched to the pupil's answers"
            />
          </div>
        </div>
        <ReportViewer setKey="tos" only="talk" />
      </div>
    </div>
    <div className="band pale" id="tos-staff">
      <div className="wrap">
        <h2>What staff see.</h2>
        <ReportViewer setKey="tos" only="staff" />
      </div>
    </div>
    <div className="band" id="tos-school">
      <div className="wrap">
        <h2>What the school sees.</h2>
        <ReportViewer setKey="tos" only="insights" />
      </div>
    </div>
    <div className="band pale" id="tos-safe">
      <div className="wrap split">
        <div>
          <h2>Safe and secure.</h2>
          <p className="lead">
            The Other Side is built to keep pupils safe and their information
            secure.
          </p>
          <ul className="ticks">
            <li>
              {SYM}Only the staff your school chooses can sign in: the school
              lead, the safeguarding lead and behaviour leads.
            </li>
            <li>
              {SYM}Reports use the pupil&apos;s first name only. Names stay in
              your school&apos;s own area, and Elara cannot see them.
            </li>
            <li>
              {SYM}Worrying words pause the questions until a member of staff
              enters their PIN. The safeguarding lead is told straight away.
            </li>
            <li>
              {SYM}If there is a safety concern, copies for other staff are held
              until the safeguarding lead releases them.
            </li>
            <li>
              {SYM}The Staff Support Guide goes straight to the right staff by
              secure email. Pupils get their guide from the member of staff with
              them.
            </li>
            <li>
              {SYM}Nothing is saved on the tablet. A link sent to a pupil stops
              working after 15 minutes if it is not opened.
            </li>
            <li>
              {SYM}Elara only sees named records if your school gives time
              limited support access, and every view is logged.
            </li>
            <li>
              {SYM}The pupil&apos;s words are never changed. It works alongside
              your behaviour and safeguarding policies, not instead of them.
            </li>
          </ul>
        </div>
        <div style={{ maxWidth: 440, marginInline: 'auto', width: '100%' }}>
          <img
            className="frame"
            src="/assets/tos-pause.jpg"
            alt="Let's pause for a moment: the screen a pupil sees if they write something worrying"
          />
        </div>
      </div>
    </div>
    <div className="band">
      <img
        className="water"
        src="/assets/elara-symbol.png"
        alt=""
        style={{ right: '-10%', top: '-20%' }}
      />
      <div className="wrap">
        <div className="split">
          <div>
            <h2>How The Other Side supports inclusion.</h2>
            <p className="lead">
              The School Insights report gives you evidence, and practical ideas,
              to help you meet and show inclusion.
            </p>
            <p>
              Use it in your inclusion strategy for the DfE, your Ofsted self
              evaluation, and your reports to governors.
            </p>
            <div className="btns">
              <Link className="btn" to="/inclusion#ofsted-map">
                How it supports Ofsted
              </Link>
              <Link className="btn line" to="/inclusion#dfe">
                Evidence for the DfE
              </Link>
            </div>
          </div>
          <div
            className="circ"
            style={{ width: 'min(250px,60%)', marginInline: 'auto' }}
          >
            <img src="/assets/tos-cover.jpg" alt="Pupils working at their desks" />
          </div>
        </div>
      </div>
    </div>
    <div className="band pale" id="tos-faq">
      <div className="wrap">
        <div className="split" style={{ alignItems: 'start' }}>
          <div>
            <h2>Questions schools ask.</h2>
            <div className="acc">
              <Disclosure
                className="disclosure"
                btnClassName="disclosure-btn"
                summary="When does a pupil use The Other Side?"
              >
                <div className="ans">
                  <p>
                    After being asked to leave a lesson, or after another
                    incident in school, once they are calm.
                  </p>
                </div>
              </Disclosure>
              <Disclosure
                className="disclosure"
                btnClassName="disclosure-btn"
                summary="Does it decide what happened?"
              >
                <div className="ans">
                  <p>
                    No. The Staff Support Guide gives the pupil&apos;s account.
                    It does not decide what happened. The conversation with a
                    named member of staff is where both sides are heard and next
                    steps are agreed.
                  </p>
                </div>
              </Disclosure>
              <Disclosure
                className="disclosure"
                btnClassName="disclosure-btn"
                summary="Does it work with our school system?"
              >
                <div className="ans">
                  <p>
                    Yes. The Staff Support Guide includes a short record ready to
                    copy into CPOMS, Arbor, Bromcom or SIMS. After the talk,
                    staff record what was agreed in two clicks.
                  </p>
                </div>
              </Disclosure>
              <Disclosure
                className="disclosure"
                btnClassName="disclosure-btn"
                summary="What do leaders and governors see?"
              >
                <div className="ans">
                  <p>
                    One School Insights report each term, with no pupil names
                    shown. It includes a one page decision brief, why pupils used
                    The Other Side and what they said made things harder,
                    patterns for groups such as pupils on the SEN register, up to
                    three priorities each with an owner and review date, whether
                    things are improving, and evidence for your Ofsted self
                    evaluation and inclusion strategy.
                  </p>
                </div>
              </Disclosure>
              <Disclosure
                className="disclosure"
                btnClassName="disclosure-btn"
                summary="Who can see the reports?"
              >
                <div className="ans">
                  <p>
                    Only the staff your school chooses can sign in: the school
                    lead, the safeguarding lead and behaviour leads. The Staff
                    Support Guide goes to the member of staff who will talk it
                    through, and the member of staff involved, by secure email.
                    Pupils get their own guide from the member of staff with
                    them.
                  </p>
                </div>
              </Disclosure>
              <Disclosure
                className="disclosure"
                btnClassName="disclosure-btn"
                summary="How is The Other Side priced?"
              >
                <div className="ans">
                  <p>
                    A flat fee based on the number of pupils on roll, with no
                    extra charge per pupil. Get in touch for a quote.
                  </p>
                </div>
              </Disclosure>
            </div>
          </div>
          <div
            className="circ side-photo"
            style={{ marginTop: '4rem' }}
          >
            <img src="/assets/n-class-yellow.jpg" alt="" />
          </div>
        </div>
      </div>
    </div>
    <div className="band">
      <div className="wrap">
        <div className="cta">
          <img className="water" src="/assets/elara-symbol.png" alt="" />
          <div className="circ ctac">
            <img src="/assets/teacher-helping.jpg" alt="" />
          </div>
          <div>
            <h2>Book a demo of The Other Side.</h2>
            <p>
              See a full Ready to Talk guide, Staff Support Guide and School
              Insights report in a demo.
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

export default TheOtherSidePage;
