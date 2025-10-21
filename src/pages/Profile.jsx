function Profile() {
  return (
    <section className="section">
      <div className="container">
        <div style={headerStyle}>
          <h1 style={titleStyle}>User Profile</h1>
          <p style={subtitleStyle}>Manage your account information</p>
        </div>

        <div style={profileLayoutStyle}>
          <div className="card" style={profileCardStyle}>
            <div style={avatarSectionStyle}>
              <div style={avatarStyle}>👤</div>
              <h2 style={userNameStyle}>Demo User</h2>
              <p style={userEmailStyle}>demo@example.com</p>
            </div>

            <div style={infoSectionStyle}>
              <h3 style={sectionTitleStyle}>Account Information</h3>
              <div style={infoGridStyle}>
                <div style={infoItemStyle}>
                  <label style={infoLabelStyle}>Member Since</label>
                  <div style={infoValueStyle}>January 2024</div>
                </div>
                <div style={infoItemStyle}>
                  <label style={infoLabelStyle}>Account Type</label>
                  <div style={infoValueStyle}>Premium</div>
                </div>
                <div style={infoItemStyle}>
                  <label style={infoLabelStyle}>Status</label>
                  <div style={statusBadgeStyle}>Active</div>
                </div>
              </div>
            </div>
          </div>

          <div style={activitySectionStyle}>
            <div className="card">
              <h3 style={sectionTitleStyle}>Recent Activity</h3>
              <div style={activityListStyle}>
                <div style={activityItemStyle}>
                  <div style={activityIconStyle}>🔐</div>
                  <div>
                    <div style={activityTextStyle}>Logged in to dashboard</div>
                    <div style={activityTimeStyle}>2 minutes ago</div>
                  </div>
                </div>
                <div style={activityItemStyle}>
                  <div style={activityIconStyle}>📊</div>
                  <div>
                    <div style={activityTextStyle}>Viewed analytics report</div>
                    <div style={activityTimeStyle}>1 hour ago</div>
                  </div>
                </div>
                <div style={activityItemStyle}>
                  <div style={activityIconStyle}>⚙️</div>
                  <div>
                    <div style={activityTextStyle}>Updated profile settings</div>
                    <div style={activityTimeStyle}>2 days ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const headerStyle = {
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

const profileLayoutStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '2rem'
}

const profileCardStyle = {
  textAlign: 'center'
}

const avatarSectionStyle = {
  marginBottom: '2rem',
  paddingBottom: '2rem',
  borderBottom: '1px solid var(--border)'
}

const avatarStyle = {
  width: '80px',
  height: '80px',
  background: 'var(--primary)',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '2rem',
  margin: '0 auto 1rem'
}

const userNameStyle = {
  fontSize: '1.5rem',
  fontWeight: '600',
  marginBottom: '0.5rem',
  color: 'var(--dark)'
}

const userEmailStyle = {
  color: 'var(--gray)'
}

const infoSectionStyle = {
  textAlign: 'left'
}

const sectionTitleStyle = {
  fontSize: '1.25rem',
  fontWeight: '600',
  marginBottom: '1rem',
  color: 'var(--dark)'
}

const infoGridStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
}

const infoItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0.5rem 0'
}

const infoLabelStyle = {
  fontWeight: '500',
  color: 'var(--gray)'
}

const infoValueStyle = {
  fontWeight: '600',
  color: 'var(--dark)'
}

const statusBadgeStyle = {
  background: 'var(--success)',
  color: 'white',
  padding: '0.25rem 0.75rem',
  borderRadius: '20px',
  fontSize: '0.8rem',
  fontWeight: '600'
}

const activitySectionStyle = {
  // Empty for now
}

const activityListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
}

const activityItemStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '1rem',
  padding: '1rem',
  background: '#f8fafc',
  borderRadius: '8px'
}

const activityIconStyle = {
  fontSize: '1.2rem',
  marginTop: '0.2rem'
}

const activityTextStyle = {
  fontWeight: '500',
  color: 'var(--dark)',
  marginBottom: '0.25rem'
}

const activityTimeStyle = {
  fontSize: '0.8rem',
  color: 'var(--gray)'
}

export default Profile