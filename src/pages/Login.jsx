import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

function Login({ setIsLoggedIn }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/dashboard'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    setTimeout(() => {
      if (formData.email === 'demo@example.com' && formData.password === 'password') {
        setIsLoggedIn(true)
        navigate(from, { replace: true }) 
      } else {
        setError('Invalid credentials. Use: demo@example.com / password')
      }
      setIsLoading(false)
    }, 1500)
  }

  return (
    <section className="section">
      <div className="container">
        <div style={loginContainerStyle}>
          <div className="card" style={loginCardStyle}>
            <div style={loginHeaderStyle}>
              <h1 style={loginTitleStyle}>Welcome Back</h1>
              <p style={loginSubtitleStyle}>Sign in to your account</p>
            </div>

            {error && (
              <div style={errorStyle}>
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={formStyle}>
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                  placeholder="Enter your email"
                  disabled={isLoading}
                />
              </div>

              <div style={inputGroupStyle}>
                <label style={labelStyle}>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                  placeholder="Enter your password"
                  disabled={isLoading}
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={submitButtonStyle}
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            <div style={demoCredentialsStyle}>
              <h4>Demo Credentials:</h4>
              <p>Email: demo@example.com</p>
              <p>Password: password</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const loginContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '60vh'
}

const loginCardStyle = {
  width: '100%',
  maxWidth: '400px',
  margin: '0 auto'
}

const loginHeaderStyle = {
  textAlign: 'center',
  marginBottom: '2rem'
}

const loginTitleStyle = {
  fontSize: '2rem',
  fontWeight: '700',
  marginBottom: '0.5rem',
  color: 'var(--dark)'
}

const loginSubtitleStyle = {
  color: 'var(--gray)'
}

const errorStyle = {
  background: '#fef2f2',
  color: 'var(--error)',
  padding: '1rem',
  borderRadius: '8px',
  marginBottom: '1.5rem',
  border: '1px solid #fecaca'
}

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem'
}

const inputGroupStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem'
}

const labelStyle = {
  fontWeight: '600',
  color: 'var(--dark)',
  fontSize: '0.9rem'
}

const inputStyle = {
  padding: '0.75rem',
  border: '1px solid var(--border)',
  borderRadius: '8px',
  fontSize: '1rem',
  transition: 'border-color 0.3s ease'
}

const submitButtonStyle = {
  width: '100%',
  fontSize: '1rem',
  padding: '1rem'
}

const demoCredentialsStyle = {
  marginTop: '2rem',
  padding: '1rem',
  background: '#f0f9ff',
  border: '1px solid #bae6fd',
  borderRadius: '8px',
  textAlign: 'center'
}

export default Login