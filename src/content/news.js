// News articles (app/news/[slug]). The home page shows them in this order.
export const news = [
  {
    slug: 'africa-energy-week-2024',
    type: 'Company news',
    title: 'Distinguished Visitors at Africa Energy Week',
    summary: 'Conversations with industry leaders around new energy-sector opportunities and collaboration.',
    image: { src: '/assets/heroes/africa-energy-week-1-4k.jpg', alt: 'Two industry leaders in conversation at the Calaya stand', position: '50% 38%' },
    cardImage: { src: '/assets/heroes/africa-energy-week-2-4k.jpg' }, // the main photo is a pair and does not survive a portrait crop
    blocks: [
      { type: 'statement', text: 'It was a pleasure to welcome NNPC Chairman Ahmadu Musa Kida and Mr. Abiodun Afolabi of TotalEnergies to the Calaya stand at Africa Energy Week in Cape Town.' },
      {
        type: 'split',
        title: 'Thank you for taking the time to connect with us',
        text: [
          'We truly valued the insightful discussions and exchange of ideas on the evolving opportunities within the energy sector.',
          'We look forward to building on this interaction and exploring potential collaborations.',
        ],
        image: { src: '/assets/heroes/africa-energy-week-2-4k.jpg', alt: 'Visitors and the Calaya team at the stand' },
      },
      { type: 'list', tone: 'steel', title: 'About Africa Energy Week', text: 'Africa Energy Week is the continent’s leading energy event. It brings together key stakeholders, industry leaders and decision-makers to shape the future of Africa’s energy landscape, and is a platform for networking, knowledge sharing, collaboration and investment.', items: [] },
    ],
  },
  {
    slug: 'nigerian-ministers-visit',
    type: 'Company news',
    title: 'Welcoming Nigeria’s Petroleum Ministers',
    summary: 'A forward-looking exchange on Nigeria’s energy future, local content and sector collaboration.',
    image: { src: '/assets/heroes/nigerian-ministers-2-4k.jpg', alt: 'The ministers and the Calaya team at Africa Energy Week', position: '50% 55%' },
    blocks: [
      { type: 'statement', text: 'We were honoured to welcome Hon. Heineken Lokpobiri and Hon. Ekperikpe Ekpo to the Calaya stand during Africa Energy Week in Cape Town.' },
      {
        type: 'split',
        title: 'Insightful, forward-looking conversations',
        text: [
          'We explored Nigeria’s energy future, local content development, and opportunities for collaboration to drive a sustainable oil and gas sector.',
          'We appreciate both Honourable Ministers for their time, perspectives, and commitment to advancing Nigeria’s energy agenda.',
        ],
        image: { src: '/assets/heroes/nigerian-ministers-1-4k.jpg', alt: 'The ministers with Calaya representatives' },
      },
      {
        type: 'cards',
        title: 'Our guests',
        items: [
          { title: 'Hon. Heineken Lokpobiri', text: 'Minister of Petroleum Resources (Oil). Leading Nigeria’s oil sector development and policy initiatives, focusing on maximizing the nation’s petroleum resources and ensuring sustainable growth.', plain: true },
          { title: 'Hon. Ekperikpe Ekpo', text: 'Minister of Petroleum Resources (Gas). Driving Nigeria’s gas sector transformation, promoting gas utilization, and positioning Nigeria as a leading gas producer in Africa.', plain: true },
        ],
      },
      { type: 'list', tone: 'steel', title: 'Advancing Nigeria’s energy agenda', items: ['Promoting local content development in the oil and gas sector', 'Supporting sustainable energy practices and technologies', 'Building strategic partnerships for industry growth', 'Contributing to Nigeria’s energy security and independence'] },
    ],
  },
  {
    slug: 'sound-wave-inspection-system',
    type: 'Technology',
    title: 'Sound Wave Inspection System',
    summary: 'A next-generation solution designed to accelerate tube inspections across materials and geometries.',
    image: { src: '/assets/technologies/machone/field-operator.jpg', alt: 'Operator using the handheld MachOne device' },
    partner: 'sound-wave-inspection',
    blocks: [
      { type: 'statement', text: 'The Sound Wave Inspection System (SWIS) transforms the way tube inspections are done. With MachOne’s sound-based technology, each tube takes just three seconds.' },
      { type: 'specs', items: [['3 s', 'Per tube'], ['0.25 mm', 'Smallest hole detected'], ['40 m', 'Detection range, or 80 m from both ends'], ['7–76 mm', 'Tube diameters covered']] },
      {
        type: 'split',
        title: 'Rapid, precise results without interrupting operations',
        text: [
          'SWIS is a fast inner diameter inspection system for heat exchangers. It uses sound to deliver non-invasive, precise and efficient tube inspections.',
          'At Calaya Engineering Services, we combine innovation and precision to help clients minimize downtime, improve asset reliability, and cut maintenance costs.',
        ],
        image: { src: '/assets/technologies/machone/on-site.jpg', alt: 'MachOne inspecting a tube sheet' },
      },
      {
        type: 'cards',
        title: 'Key advantages',
        items: [
          { title: 'Ultra-fast inspection', text: 'Full system inspections of heat exchangers and process tubes, with minimal downtime.' },
          { title: 'Precise defect detection', text: 'Detects holes from 0.25 mm, 2% blockage, and 20% wall loss at a pit diameter of 2.5 mm.' },
          { title: 'Any material', text: 'Ferromagnetic and non-ferromagnetic metals, graphite, and plastics.' },
          { title: 'Any tube shape', text: 'Straight, U-bend, fin-fan, twisted or spiral-wound tubes.' },
        ],
      },
    ],
  },
  {
    slug: 'venus-pipeline-inspection',
    type: 'Project update',
    title: 'Venus Pipeline Inspection',
    summary: 'A closer look at pipeline inspection technology and its field application for integrity assurance.',
    image: { src: '/assets/technologies/arix/horizontal-robot.jpg', alt: 'ARIX robotic crawler on a pipeline' },
    video: '/assets/news/latest_news3.mp4',
    partner: 'arix',
    blocks: [
      { type: 'statement', text: 'We are proud to partner with ARIX Technologies, pioneers of robotic inspection systems that are transforming how pipeline integrity is managed across the oil and gas industry.' },
      {
        type: 'split',
        title: 'The VENUS™ system',
        text: [
          'Developed by ARIX Technologies, VENUS™ is an AI-driven robotic crawler designed to perform non-intrusive, precise and efficient inspection of pipelines, even in the most challenging environments.',
          'Together, Calaya Engineering Services and ARIX Technologies are driving the future of pipeline integrity and asset management across Africa’s energy sector.',
        ],
        image: { src: '/assets/arix/arix_image2.png', alt: 'ARIX robot clamped around a pipe' },
      },
      {
        type: 'cards',
        title: 'What it brings to our operations',
        items: [
          { title: 'Real-time data and diagnostics', text: 'Accurate decision-making through advanced data collection and analysis.' },
          { title: 'Enhanced safety', text: 'Remote inspection that minimizes personnel exposure to hazardous environments.' },
          { title: 'Better cost efficiency', text: 'Streamlined inspection with reduced downtime and fewer operational disruptions.' },
          { title: 'Prolonged asset integrity', text: 'Predictive maintenance that extends the operational lifespan of critical infrastructure.' },
        ],
      },
    ],
  },
];

export const getArticle = (slug) => news.find((article) => article.slug === slug);
