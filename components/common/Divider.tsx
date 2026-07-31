export function Divider({ className = "" }: { className?: string }) {
  return <hr className={`divider ${className}`.trim()} />;
}
