import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <section className="section">
      <div className="container">
        <div style={headerStyle}>
          <h1 style={titleStyle}>Dashboard</h1>
          <p style={subtitleStyle}>Welcome to your protected dashboard!</p>
        </div>

        <div style={statsGridStyle}>
          <div className="card" style={statCardStyle}>
            <h3>📈 Performance</h3>
            <p style={statValueStyle}>98%</p>
            <p style={statLabelStyle}>Uptime</p>
          </div>
          <div className="card" style={statCardStyle}>
            <h3>👥 Users</h3>
            <p style={statValueStyle}>1,234</p>
            <p style={statLabelStyle}>Active</p>
          </div>
          <div className="card" style={statCardStyle}>
            <h3>💰 Revenue</h3>
            <p style={statValueStyle}>$45.6K</p>
            <p style={statLabelStyle}>This Month</p>
          </div>
        </div>

        <div style={quickActionsStyle}>
          <h2 style={sectionTitleStyle}>Quick Actions</h2>
          <div style={actionsGridStyle}>
            <Link to="/profile" style={actionCardStyle}>
              <div style={actionIconStyle}>👤</div>
              <h4>View Profile</h4>
              <p>Manage your account settings</p>
            </Link>
            <div style={actionCardStyle}>
              <div style={actionIconStyle}>⚙️</div>
              <h4>Settings</h4>
              <p>Configure your preferences</p>
            </div>
            <div style={actionCardStyle}>
              <div style={actionIconStyle}>📊</div>
              <h4>Analytics</h4>
              <p>View detailed reports</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const headerStyle = {
  textAlign: 'center',
  marginBottom: '3rem'
}

const titleStyle = {
  fontSize: '2.5rem',
  fontWeight: '700',
  marginBottom: '1rem',
  color: 'var(--dark)'
}

const subtitleStyle = {
  fontSize: '1.2rem',
  color: 'var(--gray)'
}

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '2rem',
  marginBottom: '3rem'
}

const statCardStyle = {
  textAlign: 'center'
}

const statValueStyle = {
  fontSize: '2.5rem',
  fontWeight: '700',
  color: 'var(--primary)',
  margin: '1rem 0 0.5rem'
}

const statLabelStyle = {
  color: 'var(--gray)',
  fontSize: '0.9rem'
}

const quickActionsStyle = {
  marginTop: '3rem'
}

const sectionTitleStyle = {
  fontSize: '1.5rem',
  fontWeight: '600',
  marginBottom: '1.5rem',
  color: 'var(--dark)'
}

const actionsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '1.5rem'
}

const actionCardStyle = {
  background: 'white',
  padding: '1.5rem',
  borderRadius: '12px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  border: '1px solid var(--border)',
  textDecoration: 'none',
  color: 'inherit',
  transition: 'transform 0.3s ease',
  cursor: 'pointer'
}

const actionIconStyle = {
  fontSize: '2rem',
  marginBottom: '1rem'
}

export default Dashboard