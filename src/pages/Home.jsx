import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <section style={heroStyle}>
        <div className="container">
          <div style={heroContentStyle}>
            <div style={heroTextStyle}>
              <h1 style={heroTitleStyle}>
                Secure Authentication 
                <span style={{color: 'var(--primary)'}}> Demo</span>
              </h1>
              <p style={heroSubtitleStyle}>
                Experience seamless login flow with React Router protection. 
                See how protected routes work in action.
              </p>
              <div style={heroButtonsStyle}>
                <Link to="/login" className="btn btn-primary">
                  Try Login Demo
                </Link>
                <Link to="/dashboard" className="btn btn-outline">
                  Try Access Dashboard
                </Link>
              </div>
            </div>
            <div style={heroVisualStyle}>
              <div style={authFlowStyle}>
                <div style={flowStepStyle}>
                  <div style={stepNumberStyle}>1</div>
                  <div style={stepTextStyle}>Visit Login Page</div>
                </div>
                <div style={flowArrowStyle}>→</div>
                <div style={flowStepStyle}>
                  <div style={stepNumberStyle}>2</div>
                  <div style={stepTextStyle}>Enter Credentials</div>
                </div>
                <div style={flowArrowStyle}>→</div>
                <div style={flowStepStyle}>
                  <div style={stepNumberStyle}>3</div>
                  <div style={stepTextStyle}>Access Protected Pages</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={featuresStyle}>
        <div className="container">
          <h2 style={sectionTitleStyle}>What You'll Learn</h2>
          <div style={featuresGridStyle}>
            <div className="card">
              <h3>🔒 Protected Routes</h3>
              <p>How to restrict access to certain pages without authentication</p>
            </div>
            <div className="card">
              <h3>🔄 Route Redirects</h3>
              <p>Automatic redirects based on authentication status</p>
            </div>
            <div className="card">
              <h3>🎯 Conditional Navigation</h3>
              <p>Different navigation menus for logged-in vs logged-out users</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const heroStyle = {
  padding: '6rem 0',
  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
  minHeight: '80vh',
  display: 'flex',
  alignItems: 'center'
}

const heroContentStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '4rem',
  alignItems: 'center'
}

const heroTextStyle = {
  maxWidth: '500px'
}

const heroTitleStyle = {
  fontSize: '3rem',
  fontWeight: '700',
  lineHeight: '1.1',
  marginBottom: '1.5rem',
  color: 'var(--dark)'
}

const heroSubtitleStyle = {
  fontSize: '1.2rem',
  color: 'var(--gray)',
  marginBottom: '2rem',
  lineHeight: '1.6'
}

const heroButtonsStyle = {
  display: 'flex',
  gap: '1rem'
}

const heroVisualStyle = {
  display: 'flex',
  justifyContent: 'center'
}

const authFlowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  background: 'white',
  padding: '2rem',
  borderRadius: '12px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
}

const flowStepStyle = {
  textAlign: 'center',
  padding: '1rem'
}

const stepNumberStyle = {
  width: '3rem',
  height: '3rem',
  background: 'var(--primary)',
  color: 'white',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 0.5rem',
  fontWeight: 'bold'
}

const stepTextStyle = {
  fontSize: '0.9rem',
  color: 'var(--dark)',
  fontWeight: '500'
}

const flowArrowStyle = {
  fontSize: '1.5rem',
  color: 'var(--gray)'
}

const featuresStyle = {
  background: 'white'
}

const sectionTitleStyle = {
  fontSize: '2.5rem',
  fontWeight: '700',
  textAlign: 'center',
  marginBottom: '3rem',
  color: 'var(--dark)'
}

const featuresGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '2rem'
}

export default Home