export default function SectionLabel({ children, className = 'bg-[var(--label)] text-ink' }) {
  return <p className={`inline-block px-3 text-[13px] font-medium uppercase leading-6 ${className}`}>{children}</p>;
}
