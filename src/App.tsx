
import FactoryRegistration from './FactoryRegistration';
import BuyerRequirement from './assets/BuyerRequirement';
import { useState } from 'react';

type FactoryCard = {
  name: string;
  process: string;
  location: string;
  capacity: string;
  match: string;
  reasons: string[];
  verified: boolean;
};

const stats = [
  { label: 'Factories onboarded', value: '12' },
  { label: 'Average response time', value: '2.4 days' },
  { label: 'Success rate', value: '82%' },
  { label: 'Parts matched', value: '149' },
];

const factories: FactoryCard[] = [
  {
    name: 'Belagavi Precision Castings',
    process: 'CNC machining + casting',
    location: 'Udyambag',
    capacity: '1,400 hours / month',
    match: 'Demo',
    reasons: ['CNC turning available', 'Material compatibility to be checked'],
    verified: false,
  },
  {
    name: 'Shree Machining Works',
    process: 'Turning and milling',
    location: 'Macche',
    capacity: '860 hours / month',
    match: 'Demo',
    reasons: ['Suitable processes to be checked', 'Capacity to be confirmed'],
    verified: false,
  },
  {
    name: 'Nandi Fabrication Labs',
    process: 'Fabrication and finishing',
    location: 'Peenya',
    capacity: '620 hours / month',
    match: 'Demo',
    reasons: ['Surface finishing to be checked', 'Availability to be confirmed'],
    verified: false,
  },
];

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'factory' | 'buyer'>('home');

  function navigate(page: 'home' | 'factory' | 'buyer') {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }

  if (currentPage === 'factory') {
    return (
      <div className="app-shell">
        <button className="secondary-button" onClick={() => navigate('home')}>
          ← Back to Home
        </button>
        <FactoryRegistration />
      </div>
    );
  }

  if (currentPage === 'buyer') {
    return (
      <div className="app-shell">
        <button className="secondary-button" onClick={() => navigate('home')}>
          ← Back to Home
        </button>
        <BuyerRequirement />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <div className="brand-mark">MM</div>
          <div>
            <div className="brand-name">MachineMatch</div>
            <div className="brand-subtitle">Belagavi</div>
          </div>
        </div>

        <nav className="nav">
          <a href="#platform">Platform</a>
          <a href="#buyers">Buyers</a>
          <a href="#factories">Factories</a>
          <a href="#pilot">Pilot</a>
        </nav>

        <div className="nav-actions">
          <button className="ghost-button">Log in</button>
          <button className="primary-button" onClick={() => navigate('buyer')}>
            Find a Factory
          </button>
        </div>
      </header>

      <main>
        <h2>Jenkins Automation Test Successful!</h2>

        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              Capability-based sourcing for manufacturing
            </span>

            <h1>Find the right manufacturing partner in Belagavi.</h1>

            <p>
              Connect your production requirements with local foundry
              and machining capabilities through transparent,
              capability-based matching.
            </p>

            <div className="cta-row">
              <button className="primary-button" onClick={() => navigate('buyer')}>
                Find a Factory
              </button>

              <button className="secondary-button" onClick={() => navigate('factory')}>
                Register Your Factory
              </button>
            </div>

            <div className="mini-steps">
              <div><strong>1</strong><span>Share your requirement</span></div>
              <div><strong>2</strong><span>Discover suitable factories</span></div>
              <div><strong>3</strong><span>Compare quotations</span></div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-header">
              <span className="status-dot" />
              <span>Factory registration API tested</span>
            </div>

            <div className="metric-grid">
              {stats.map((item) => (
                <div key={item.label} className="metric-card">
                  <span className="metric-value">{item.value}</span>
                  <span className="metric-label">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="match-card">
              <div className="match-header">
                <span>Factory matching preview</span>
                <span className="match-score">Demo</span>
              </div>
              <h3>MachineMatch</h3>
              <ul>
                <li>Compare manufacturing capabilities</li>
                <li>Check material and process compatibility</li>
                <li>Review factory availability</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="platform">
          <div className="section-heading">
            <span className="eyebrow">Why it works</span>
            <h2>Transparent matching from requirement to quotation.</h2>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-badge badge-copper">01</span>
              <h3>Structured requirements</h3>
              <p>Buyers describe materials, dimensions, quantities and deadlines.</p>
            </article>

            <article className="feature-card">
              <span className="feature-badge badge-teal">02</span>
              <h3>Factory capabilities</h3>
              <p>Factory profiles capture machines, processes and capacity.</p>
            </article>

            <article className="feature-card">
              <span className="feature-badge badge-brass">03</span>
              <h3>Meaningful matching</h3>
              <p>Compare technical requirements with registered factory capabilities.</p>
            </article>
          </div>
        </section>

        <section className="section section-alt" id="buyers">
          <div className="section-heading narrow">
            <span className="eyebrow">Buyer workflow</span>
            <h2>From enquiry to final order in one place.</h2>
            <p>
              Submit your manufacturing requirements and technical
              drawing through a simple guided form.
            </p>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span>1</span>
              <div>
                <h3>Share your requirement</h3>
                <p>Describe the product you need and upload a drawing.</p>
              </div>
            </div>

            <div className="timeline-item">
              <span>2</span>
              <div>
                <h3>Review suitable factories</h3>
                <p>Compare capabilities and availability after matching is implemented.</p>
              </div>
            </div>

            <div className="timeline-item">
              <span>3</span>
              <div>
                <h3>Receive quotations</h3>
                <p>Review quotations from interested factories.</p>
              </div>
            </div>
          </div>

          <button className="primary-button" onClick={() => navigate('buyer')}>
            Submit Your Manufacturing Requirement
          </button>
        </section>

        <section className="section" id="factories">
          <div className="section-heading">
            <span className="eyebrow">Factory directory preview</span>
            <h2>Discover manufacturing capabilities.</h2>
            <p>
              The cards below are placeholders, not actual factory
              listings. Real factory data will come from registrations.
            </p>
          </div>

          <div className="factory-grid">
            {factories.map((factory) => (
              <article key={factory.name} className="factory-card">
                <div className="factory-topline">
                  <div>
                    <h3>{factory.name}</h3>
                    <p>{factory.process}</p>
                  </div>
                  <span className="verify needs-review">Sample</span>
                </div>

                <div className="factory-meta">
                  <span>{factory.location}</span>
                  <span>{factory.capacity}</span>
                </div>

                <div className="score-row">
                  <span>Matching status</span>
                  <strong>{factory.match}</strong>
                </div>

                <ul>
                  {factory.reasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <button className="primary-button" onClick={() => navigate('factory')}>
            Register Your Factory
          </button>
        </section>

        <section className="section section-alt" id="pilot">
          <div className="pilot-banner">
            <div>
              <span className="eyebrow">Pilot focus</span>
              <h2>Start small, verify accurately, and improve the workflow.</h2>
            </div>
            <button className="primary-button" onClick={() => navigate('factory')}>
              Join as a Factory
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
