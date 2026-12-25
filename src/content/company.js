import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export const socials = [
  [Linkedin, 'https://www.linkedin.com/company/calaya-engineering-services-limited/', 'LinkedIn'],
  [Twitter, 'https://x.com/calayaeng2005', 'X'],
  [Instagram, 'https://www.instagram.com/calaya_ltd/', 'Instagram'],
  [Facebook, 'https://www.facebook.com/Calayaengineeringservices', 'Facebook'],
];

const flags = '/assets/flags/';
const shared = ['info@calayaengineering.com', 'calayaengineering@yahoo.co.uk'];

export const offices = [
  { country: 'Nigeria', role: 'Headquarters', flag: `${flags}Flag_of_Nigeria.png`, flagFit: 'object-fill', address: 'Plot 194B, 23 Fiddil Avenue, Off Ordinance Road, Trans-Amadi, Port Harcourt, Rivers State, Nigeria. P.O. Box 4738', phones: ['(+234) 84301123', '(+234) 9028219836'], emails: shared },
  { country: 'Malaysia', role: 'Asia Pacific office', flag: `${flags}Flag_of_Malaysia.svg.png`, flagFit: 'object-cover object-left', address: '4806-11-3 Jalan CBD Perdana 2, Cyberjaya 6300, Selangor', phones: ['+968-95221083', '+968-24501499'], fax: '+968-24501288', emails: shared },
  { country: 'Mozambique', role: 'Operations center', flag: `${flags}Flag_of_Mozambique.svg.png`, flagFit: 'object-cover object-left', address: 'Av Olof Palme, 244-2 Andar 402, Maputo', phones: ['00258823165166'], emails: shared },
  { country: 'Equatorial Guinea', role: 'Regional office', flag: `${flags}first_flag_of_equatorial_guinea.png`, flagFit: 'object-cover object-left', address: 'Carreterra Malabo, Sampaka S/N Bioko Norte, R.G.E.', phones: ['(+240) 222 267 366', '(+240) 551 632 846'], emails: shared },
  { country: 'Congo Brazzaville', role: 'Operations center', flag: `${flags}Flag_of_the_Republic_of_the_Congo.svg.png`, address: 'Congo (Gc Congosarl) Quarter Cq, 118 Tchimbamba Arrondissement E.P Lumumba, Pointe-Noire', phones: ['(+240) 66406541'], emails: shared },
  { country: 'Spain', role: 'European office', flag: `${flags}Flag_of_Spain.svg.png`, address: 'C/Martin Fierro – 3, 30, 1a; 50012 Zaragoza, España', phones: ['(+34) 671418761'], emails: shared },
  { country: 'Angola', role: 'Regional office', flag: `${flags}Flag-Angola (1).png`, address: 'CITEC, Bairro Simulabuco, Cabinda', phones: ['(+244) 933515530', '(+244) 930614514'], emails: shared },
  { country: 'United Kingdom', role: 'UK office', flag: `${flags}Flag_of_the_United_Kingdom_(1-2).svg.webp`, address: 'Bradwell and Partners, 219 Titan Court, 3 Bishop Square, Hatfield Business Park, AL10 9NA', phones: ['(+44) 161 460 5756'], emails: shared },
  { country: 'Ghana', role: 'Regional office', flag: `${flags}Flag_of_Ghana.svg.png`, address: 'House Number 104, Kwame Asante Avenue, Westlands, Accra, Ghana', phones: ['(+233) 244636563'], emails: ['info.ghana@calayaengineering.com', 'Kwadwo.Poku@calayaengineering.com'] },
];
