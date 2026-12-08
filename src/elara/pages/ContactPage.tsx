import type { CSSProperties } from 'react';
import EnquiryForm from '../components/EnquiryForm';

const ContactPage = () => (
  <>
    <div className="phero" style={{ paddingBottom: '2rem' }}>
      <img
        className="water"
        src="/assets/elara-symbol.png"
        alt=""
        style={{ right: '-12%', top: '-30%' }}
      />
      <div className="wrap">
        <div>
          <div>
            <div className="eyebrow">
              <img src="/assets/elara-symbol.png" alt="" />
              Contact us
            </div>
            <h1>Book a demo or a discussion.</h1>
            <p className="lead">
              Tell us a little about your school and we will be in touch within
              two working days.
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className="band" style={{ paddingTop: '2.5rem' }}>
      <div className="wrap contact">
        <div>
          <h3>What happens next.</h3>
          <ol
            className="steps"
            style={
              {
                '--n': 1,
                gridTemplateColumns: '1fr',
                marginTop: '1.8rem',
                textAlign: 'left',
              } as CSSProperties
            }
          >
            <li
              style={{
                textAlign: 'left',
                display: 'grid',
                gridTemplateColumns: '52px 1fr',
                columnGap: '1.2rem',
              }}
            >
              <span style={{ gridColumn: 2 }}>
                <h4>We call you</h4>
                <p style={{ margin: 0 }}>
                  A short call to understand your school and your priorities.
                </p>
              </span>
            </li>
            <li
              style={{
                textAlign: 'left',
                display: 'grid',
                gridTemplateColumns: '52px 1fr',
                columnGap: '1.2rem',
              }}
            >
              <span style={{ gridColumn: 2 }}>
                <h4>Live demo</h4>
                <p style={{ margin: 0 }}>
                  We walk you through real example reports and guides.
                </p>
              </span>
            </li>
            <li
              style={{
                textAlign: 'left',
                display: 'grid',
                gridTemplateColumns: '52px 1fr',
                columnGap: '1.2rem',
              }}
            >
              <span style={{ gridColumn: 2 }}>
                <h4>Your quote</h4>
                <p style={{ margin: 0 }}>
                  A clear flat fee for the size of your school.
                </p>
              </span>
            </li>
          </ol>
          <div className="box" style={{ marginTop: '2.4rem' }}>
            <p style={{ margin: '0 0 .4rem' }}>
              <b style={{ color: 'var(--navy)' }}>Email</b>{' '}
              <a href="mailto:hello@elara.org.uk">hello@elara.org.uk</a>
            </p>
            <p style={{ margin: 0 }}>
              <b style={{ color: 'var(--navy)' }}>Based in</b> West Yorkshire,
              working with schools across England.
            </p>
          </div>
        </div>
        <div>
          <EnquiryForm />
        </div>
      </div>
    </div>
  </>
);

export default ContactPage;
