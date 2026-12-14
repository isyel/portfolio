// Highlighted placeholder for facts still to confirm. Search the repo for <Ph> before launch.
export function Ph({ children }: { children: React.ReactNode }) {
  return <span className="ph">{children}</span>;
}

// Renders plain text, highlighting any [bracketed] bits as placeholders. Used for frontmatter fields.
export function Rich({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") ? <Ph key={i}>{part}</Ph> : part
      )}
    </>
  );
}
