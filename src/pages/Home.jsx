import { useState } from 'react'
import Log from '../middleware/logger'

// Home renders the assessment button and handles user interaction.
function Home() {
  const [isLogging, setIsLogging] = useState(false)

  // handleLogClick sends the required log and reports the result in the browser console.
  const handleLogClick = async () => {
    setIsLogging(true)

    try {
      await Log('frontend', 'info', 'component', 'Button clicked by user')
      console.info('Log sent successfully: Button clicked by user')
    } catch (error) {
      console.error('Failed to send log:', error)
    } finally {
      setIsLogging(false)
    }
  }

  return (
    <main className="home-page">
      {/* Page header explains the purpose of the small evaluation UI. */}
      <section className="home-panel" aria-labelledby="home-title">
        <p className="eyebrow">Frontend Evaluation</p>
        <h1 id="home-title">Logging Middleware Demo</h1>
        <p className="description">
          Click the button to send the required frontend log event to the
          evaluation service.
        </p>

        {/* Button triggers the reusable Log middleware function. */}
        <button
          type="button"
          className="log-button"
          onClick={handleLogClick}
          disabled={isLogging}
        >
          {isLogging ? 'Sending log...' : 'Send Log'}
        </button>
      </section>
    </main>
  )
}

export default Home
