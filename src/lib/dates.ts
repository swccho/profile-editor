export function formatDateYM(value: string) {
  // Supports "YYYY-MM" or "YYYY-MM-DD"
  const [y, m] = value.split("-");
  if (!y || !m) return value;
  const month = new Date(Number(y), Number(m) - 1, 1).toLocaleString("en-US", {
    month: "short",
  });
  return `${month} ${y}`;
}

