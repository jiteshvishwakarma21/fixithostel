// A label with its input (children) and an error message below it.
export default function Field({ label, error, children }) {
  return (
    <label className="field">
      {label}
      {children}
      {error && <span className="error">{error}</span>}
    </label>
  )
}
