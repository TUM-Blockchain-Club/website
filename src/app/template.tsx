/**
 * Re-mounted by Next.js on every navigation (unlike layout.tsx), so the CSS
 * animation below replays and gives page changes a soft fade instead of an
 * instant swap. See `.page-transition` in globals.css.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
