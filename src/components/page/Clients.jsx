import Image from 'next/image';
import SectionLabel from '../ui/SectionLabel';
import { container, sectionTitle } from './styles';

const dir = '/assets/clients/';
export const featuredClients = [
  ['total_logo.png', 'TotalEnergies'], ['chevron_logo.jpg', 'Chevron'], ['Shell_nigeria.png', 'Shell Nigeria'], ['naoc_logo.jpg', 'NAOC'],
  ['nlng.png', 'NLNG'], ['saipem.png', 'Saipem'], ['Dangote_Group_Logo.svg.png', 'Dangote'], ['Tenaris_Logo.png', 'Tenaris'],
];
export const allClients = [
  ...featuredClients,
  ['addax_logo.jpg', 'Addax Petroleum'], ['afren_logo.jpg', 'Afren'], ['amni_logo.jpg', 'Amni International'], ['belemaoil_logo.jpg', 'Belema Oil'],
  ['egbin_logo.jpg', 'Egbin Power'], ['eglng_logo.jpg', 'EG LNG'], ['enageed_logo.jpg', 'Enageed'], ['energia_logo.jpg', 'Energia'], ['eroton_logo.jpg', 'Eroton'],
  ['exxon_logo.jpg', 'ExxonMobil'], ['forteoil_logo.jpg', 'Forte Oil'], ['heosl_logo.jpg', 'HEOSL'], ['julius-berger_logo.jpg', 'Julius Berger'],
  ['marathon-oil_logo.jpg', 'Marathon Oil'], ['moni_pulo_logo.jpg', 'Moni Pulo'], ['nestoil_logo.jpg', 'Nestoil'], ['niger-delta_logo.jpg', 'Niger Delta'],
  ['nddc_logo.jpg', 'NDDC'], ['nigerian-gas_logo.jpg', 'Nigerian Gas'], ['oilserv_logo.png', 'Oilserv'], ['oes_logo.jpg', 'OES'],
  ['orientalenergy_logo.png', 'Oriental Energy'], ['platform_logo.png', 'Platform Petroleum'], ['seepco_logo.png', 'SEEPCO'], ['seplat_logo.png', 'Seplat'], ['xwave_logo.png', 'Xwave'],
];

export default function Clients({ clients = featuredClients, title = 'Chosen by teams responsible for critical assets.' }) {
  return (
    <section className="band tone-white overflow-hidden">
      <div className={`${container} text-center`}>
        <SectionLabel>Our clients</SectionLabel>
        <h2 data-lines className={`mx-auto mt-5 max-w-[900px] ${sectionTitle}`}>{title}</h2>
      </div>
      <div className="mt-14 overflow-hidden">
        <div className="marquee-track flex w-max items-center motion-reduce:flex-wrap" style={{ animationDuration: `${clients.length * 4.25}s` }}>
          {[...clients, ...clients].map(([file, alt], index) => (
            <div key={`${alt}-${index}`} aria-hidden={index >= clients.length || undefined} className={`relative mx-8 h-20 w-36 shrink-0 md:mx-12 md:w-40 ${index >= clients.length ? 'motion-reduce:hidden' : ''}`}>
              <Image src={dir + file} alt={index < clients.length ? alt : ''} fill sizes="160px" className="object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
