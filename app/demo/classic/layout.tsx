// The "before" mechanism: every route in this subtree is allowed to block on
// request-time work instead of shipping a prerendered shell. This is the real
// Cache Components opt-out (see the `instant` route segment config docs),
// not a simulated delay switch.
export const instant = false;

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return children;
}
