export default function ErrorMessage({ message, error, children }) {
  const content = message || error || children;
  if (!content) return null;
  return <p className="error">{content}</p>;
}

