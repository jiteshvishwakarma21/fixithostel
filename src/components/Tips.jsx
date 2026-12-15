import { useEffect, useState } from 'react'

export default function Tips() {
  const [tips, setTips] = useState([])
  const [error, setError] = useState(false)

  // The empty [] means: fetch only once, after the first render.
  useEffect(() => {
    fetch('./tips.json')
      .then((res) => res.json())
      .then(setTips)
      .catch(() => setError(true))
  }, [])

  return (
    <section className="tips">
      <h2>Tips</h2>
      {error && <p>Tips could not be loaded.</p>}
      <ul>
        {tips.map((tip) => <li key={tip}>{tip}</li>)}
      </ul>
    </section>
  )
}
