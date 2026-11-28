export default function LoadingIndicator({
  text = "AI is thinking...",
  loading,
}) {
  if (loading === false) return null;
  return <p>{text}</p>;
}

