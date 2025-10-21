import { Link, useLocation, useNavigate } from 'react-router-dom'

function Navigation({ isLoggedIn, setIsLoggedIn }) {
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    setIsLoggedIn(false)
    navigate('/')
  }

  const navStyle = {
    background: 'white',
    borderBottom: '1px solid var(--border)',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 100
  }

  const navContentStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textDecoration: 'none',
    color: 'var(--dark)'
  }

  const navLinksStyle = {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center'
  }

  const navLinkStyle = (isActive) => ({
    textDecoration: 'none',
    color: isActive ? 'var(--primary)' : 'var(--gray)',
    fontWeight: isActive ? '600' : '400',
    transition: 'color 0.3s ease'
  })

  return (
    <nav style={navStyle}>
      <div className="container">
        <div style={navContentStyle}>
          <Link to={isLoggedIn ? "/dashboard" : "/"} style={logoStyle}>
            🔐 AuthApp
          </Link>
          
          <div style={navLinksStyle}>
            {isLoggedIn ? (

              <>
                <Link 
                  to="/dashboard" 
                  style={navLinkStyle(location.pathname === '/dashboard')}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/profile" 
                  style={navLinkStyle(location.pathname === '/profile')}
                >
                  Profile
                </Link>
                <button 
                  onClick={handleLogout}
                  className="btn btn-outline"
                  style={{marginLeft: '1rem'}}
                >
                  Logout
                </button>
              </>
            ) : (

              <>
                <Link 
                  to="/" 
                  style={navLinkStyle(location.pathname === '/')}
                >
                  Home
                </Link>
                <Link 
                  to="/login" 
                  style={navLinkStyle(location.pathname === '/login')}
                >
                  Login
                </Link>
                <Link to="/login" className="btn btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation