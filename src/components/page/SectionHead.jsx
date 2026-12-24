import SectionLabel from '../ui/SectionLabel';
import { body, sectionTitle } from './styles';

export default function SectionHead({ label, title, text, action }) {
  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        {label && <div className="mb-5"><SectionLabel>{label}</SectionLabel></div>}
        <h2 data-lines className={`max-w-[760px] ${sectionTitle}`}>{title}</h2>
      </div>
      {(text || action) && (
        <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end">
          {text && <p data-reveal className={`max-w-[480px] ${body}`}>{text}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
