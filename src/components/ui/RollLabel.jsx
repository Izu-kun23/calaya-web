// Label that rolls up to a copy of itself when the parent `group` is hovered.
export default function RollLabel({ children }) {
  return (
    <span className="block h-[1.4em] overflow-hidden leading-[1.4]">
      <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1/2 group-focus-visible:-translate-y-1/2 motion-reduce:transform-none">
        <span className="block h-[1.4em] whitespace-nowrap">{children}</span>
        <span aria-hidden="true" className="block h-[1.4em] whitespace-nowrap">{children}</span>
      </span>
    </span>
  );
}
