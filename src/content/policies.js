// Company policies (app/policies/[slug]). Wording follows the signed policy statements.
const scope = [
  ['Engineering, procurement and construction', 'EPC for oil and gas facilities, and fabrication.'],
  ['Online wellhead maintenance', 'Leak sealing and repairs, downhole fishing, and SCSSSV work.'],
  ['Calibration', 'PSVs, flow meters and tanks.'],
  ['Asset integrity and inspection', 'LRUT, IP, UT, NDT and HAT.'],
  ['Corrosion management', 'Internal corrosion, CP and DCVG.'],
  ['Advanced monitoring', 'Acoustic emission and auto corrosion mapping.'],
];

export const policies = [
  {
    slug: 'quality',
    title: 'Quality policy',
    intro: 'Our commitment to excellence and continuous improvement in quality management.',
    image: { src: '/assets/heroes/inspection-4k.jpg', alt: 'Technician checking the condition of equipment' },
    standard: 'ISO 9001:2015',
    commitments: [
      ['Clear and available', 'Ensuring that the quality policy is always available from the Managing Director and Management, is communicated with understanding to all employees at regular intervals and to all relevant interested parties, and is posted on the CESL website.'],
      ['Always improving', 'Continual improvement and maintenance of the quality management system (QMS), meeting international standards, statutory and regulatory requirements, and client requirements.'],
      ['Safe by design', 'Ensuring that provision and operation take place in a safe and healthy working environment, so as to prevent work-related injury and ill health, with workers’ engagement and involvement, and addressing risk and opportunity in achieving sustainable Quality Assurance and Quality Control.'],
      ['Led from the top', 'Top Management ensuring that the quality objectives framework is in line with the ISO 9001:2015 Standard.'],
    ],
    closing: ['Aligned with ISO 9001:2015', 'Our quality management system is aligned with the internationally recognized ISO 9001:2015 standard, ensuring consistent quality delivery and continuous improvement across all our operations.'],
    scope,
    other: ['Health and safety policy', '/policies/ohs'],
  },
  {
    slug: 'ohs',
    title: 'Health and safety policy',
    intro: 'Our commitment to providing a safe and healthy working environment.',
    image: { src: '/assets/heroes/technical-manpower-4k.jpg', alt: 'Calaya technicians working safely in the field' },
    standard: 'ISO 45001:2018',
    commitments: [
      ['Reviewed every year', 'Develop and annually review the OH&S policy statement and OH&S objectives to drive the Management System.'],
      ['Within the law', 'Fulfill all legal requirements (national, local or international) and other requirements.'],
      ['Safe conditions', 'Provide safe and healthy working conditions so as to prevent work-related injury and ill health, and practice the engagement and involvement of workers, contractors and interested parties while carrying out their operations.'],
      ['Hazards removed', 'Eliminate all known and hidden hazards through our dedicated risk assessment method.'],
      ['Always improving', 'Continual improvement of the OH&S management system through Management review meetings.'],
      ['Led from the top', 'Top Management ensuring that the OH&S objectives framework is in line with the ISO 45001:2018 Standard.'],
    ],
    closing: ['Management responsibility', 'It is the responsibility of Top Management to ensure that the OH&S Policy is consistently implemented and maintained, effectively communicated and understood across all levels of the organization, made readily accessible to interested parties upon request, and prominently displayed on the CESL website.'],
    scope,
    other: ['Quality policy', '/policies/quality'],
  },
];

export const getPolicy = (slug) => policies.find((policy) => policy.slug === slug);
