export default function IconTile({ icon: Icon, tint = 'bg-steel-tint' }) {
  return <span aria-hidden="true" className={`grid size-14 shrink-0 place-items-center rounded-lg text-ink ${tint}`}><Icon className="size-6" strokeWidth={1.75} /></span>;
}
