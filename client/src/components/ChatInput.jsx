export default function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
}) {
  return (
    <form onSubmit={onSubmit}>
      <input
        value={value}
        onChange={onChange}
        placeholder="Ask something..."
        disabled={disabled}
      />

      <button disabled={disabled || !value.trim()}>
        Send
      </button>
    </form>
  );
}