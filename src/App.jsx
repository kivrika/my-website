import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const today = new Date()
      const birthdayDate = new Date('2026-05-21T00:00:00')
      const timeDiff = birthdayDate.getTime() - today.getTime()

      if (timeDiff > 0) {
        const days = Math.floor(timeDiff / (1000 * 3600 * 24))
        const hours = Math.floor((timeDiff % (1000 * 3600 * 24)) / (1000 * 3600))
        const minutes = Math.floor((timeDiff % (1000 * 3600)) / (1000 * 60))
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000)

        setTimeLeft({ days, hours, minutes, seconds })
      }
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="centered-container">
      <div className="content">
        <img src="/G9LPoh2XMAAppjy.jpg" alt="Birthday" className="birthday-image" />

        <h1 className="main-title">Happy Birthday Esin!</h1>
        <p className="subtitle">Celebrating a special day</p>

        <div className="countdown">
          <div className="countdown-item">
            <div className="countdown-number">{timeLeft.days}</div>
            <div className="countdown-label">Days</div>
          </div>
          <div className="countdown-separator">:</div>
          <div className="countdown-item">
            <div className="countdown-number">{timeLeft.hours}</div>
            <div className="countdown-label">Hours</div>
          </div>
          <div className="countdown-separator">:</div>
          <div className="countdown-item">
            <div className="countdown-number">{timeLeft.minutes}</div>
            <div className="countdown-label">Minutes</div>
          </div>
          <div className="countdown-separator">:</div>
          <div className="countdown-item">
            <div className="countdown-number">{timeLeft.seconds}</div>
            <div className="countdown-label">Seconds</div>
          </div>
        </div>

        <p className="countdown-subtitle">Until May 21st, 2026</p>
      </div>
    </div>
  )
}

export default App
