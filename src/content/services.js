// Copy and photos for the service pages (app/services/[slug]).
export const services = [
  {
    slug: 'well-services',
    title: 'Well services',
    intro: 'Comprehensive well services for optimal performance and safety in oil and gas operations.',
    hero: { src: '/assets/heroes/well-services-4k.jpg', alt: 'Technicians in protective suits working inside a vessel' },
    sections: [
      {
        id: 'well-completion',
        title: 'Well Completion',
        description: 'Comprehensive well completion services including casing, cementing, perforation, and production equipment installation to ensure optimal well performance and longevity.',
        overview: 'Our well completion capabilities include coiled tubing, slickline, plug setting and milling, fluid pumping, nitrogen transport, flowback equipment, pressure control services, tanks and a wide range of ancillary rental equipment such as cranes, compressors, valves, and gas busters. We provide overall project design, equipment selection, accessory material preparation, project and operation reporting. We have established well completion project teams in each region in the Nigerian upstream oil and gas sector, employing a supply of experienced and qualified completion engineers.',
        services: [
          { title: 'Coiled Tubing & Slickline Operations', text: 'Professional coiled tubing and slickline services including plug setting and milling operations for well completion and intervention work.' },
          { title: 'Fluid Pumping & Nitrogen Transport', text: 'Comprehensive fluid pumping services and nitrogen transport for well completion and stimulation operations with advanced equipment.' },
          { title: 'Pressure Control & Flowback Equipment', text: 'Advanced pressure control services and flowback equipment for safe and efficient well completion operations with full safety protocols.' },
          { title: 'Project Design & Equipment Selection', text: 'Complete project design, equipment selection, and accessory material preparation with comprehensive project and operation reporting.' }
        ],
        features: [
          'Casing and Cementing Operations',
          'Perforation Services',
          'Production Equipment Installation',
          'Completion Design and Planning',
          'Well Testing and Evaluation'
        ],
        benefits: [
          'Experienced and qualified completion engineers',
          'Regional project teams across Nigeria',
          'Comprehensive equipment and rental services',
          'Complete project design and reporting'
        ],
        photos: [
          { src: '/assets/well_services/Well_completion1.jpeg', title: 'Completion Crew Onsite', text: 'Calaya completion crew performs valve verification on a newly installed surface tree before handover.', alt: 'Completion crew performing valve checks on a production wellhead' },
          { src: '/assets/well_services/well_completion2.jpeg', title: 'Completion Equipment Setup', text: 'Technicians rig up production tubing and control lines while finalising the completion assembly.', alt: 'Technicians installing production equipment during well completion' }
        ]
      },
      {
        id: 'well-intervention',
        title: 'Well Intervention',
        description: 'Advanced well intervention techniques and services to restore, enhance, or maintain well performance through specialized tools and methodologies.',
        overview: 'Our well intervention services encompass a comprehensive range of techniques designed to restore, enhance, or maintain well performance. We utilize specialized tools, advanced methodologies, and experienced personnel to address various well challenges and optimize production efficiency.',
        services: [
          { title: 'Well Stimulation Services', text: 'Advanced well stimulation techniques including acidizing, fracturing, and matrix treatments to enhance well productivity and reservoir performance.' },
          { title: 'Remedial Operations', text: 'Specialized remedial operations to address well problems, restore production, and maintain optimal well performance through targeted intervention techniques.' },
          { title: 'Production Enhancement', text: 'Comprehensive production enhancement services utilizing advanced technologies and methodologies to maximize well productivity and operational efficiency.' },
          { title: 'Well Integrity Solutions', text: 'Professional well integrity assessment and restoration services to ensure safe and reliable well operations with comprehensive monitoring and maintenance.' }
        ],
        features: [
          'Well Stimulation Services',
          'Remedial Operations',
          'Production Enhancement',
          'Well Integrity Solutions'
        ],
        benefits: [
          'Advanced intervention techniques',
          'Specialized tools and equipment',
          'Experienced intervention personnel',
          'Comprehensive well performance optimization'
        ],
        photos: [
          { src: '/assets/well_services/well_intervention1.jpeg', title: 'Night Intervention Crew', text: 'Coiled tubing operation.', alt: 'Night well intervention crew working under tower lights' },
          { src: '/assets/well_services/well_intervention2.jpeg', title: 'Heavy Intervention Spread', text: 'High-pressure pumping spread and support rig arranged around an active well during remedial work.', alt: 'Heavy intervention spread rigged up around a live well' },
          { src: '/assets/well_services/well_intervention3.jpeg', title: 'Intervention Tooling', text: 'Night shift crew executes precision intervention tools and sensors prior to running in hole.', alt: 'Technician preparing specialist well intervention tools' },
          { src: '/assets/well_services/well_intervention4.jpeg', title: 'Production Enhancement Setup', text: 'Flowback manifolds, tanks, and monitoring gear staged for a production enhancement program.', alt: 'Flowback equipment staged for production enhancement job' },
          { src: '/assets/well_services/well_intervention5.jpeg', title: 'Comprehensive Service Spread', text: 'Integrated intervention fleet with pumping units, nitrogen package, and control cabin ready for deployment.', alt: 'Complete well intervention package deployed on location' }
        ]
      },
      {
        id: 'well-head-maintenance',
        title: 'Well Head Maintenance',
        description: 'Professional wellhead maintenance services to ensure optimal performance, safety, and regulatory compliance for oil and gas production operations.',
        overview: 'Our wellhead maintenance services provide comprehensive care for wellhead equipment to ensure optimal performance, safety, and regulatory compliance. We implement preventive maintenance programs, emergency repair services, and regular safety inspections to maintain the highest standards of operational excellence.',
        services: [
          { title: 'Preventive Maintenance Programs', text: 'Comprehensive preventive maintenance programs designed to extend equipment life, reduce downtime, and ensure optimal wellhead performance through scheduled inspections and servicing.' },
          { title: 'Emergency Repair Services', text: 'Rapid response emergency repair services for critical wellhead issues, ensuring minimal downtime and maintaining safe operations with 24/7 availability.' },
          { title: 'Regulatory Compliance', text: 'Full compliance with industry regulations and standards, including documentation, reporting, and certification services to meet all regulatory requirements.' },
          { title: 'Safety Inspections', text: 'Thorough safety inspections and assessments of wellhead equipment to identify potential issues and ensure compliance with safety standards and best practices.' }
        ],
        features: [
          'Preventive Maintenance Programs',
          'Emergency Repair Services',
          'Regulatory Compliance',
          'Safety Inspections'
        ],
        benefits: [
          'Extended equipment life',
          'Reduced operational downtime',
          'Full regulatory compliance',
          'Enhanced safety standards'
        ],
        photos: [
          { src: '/assets/wellhead_maintenance/fe79bee2-882a-4c12-8136-796445c1e26b.JPG', title: 'Flange Integrity Check', text: 'Maintenance technicians secure wellhead flanges and inspect bolts during routine service.', alt: 'Technicians performing bolt integrity checks on a wellhead assembly' },
          { src: '/assets/wellhead_maintenance/ef0f3628-40a7-4e69-b707-a2867153daae.JPG', title: 'Valve Routine Service', text: 'Team flushes and lubricates tree valves with RS Clare products to keep actuation smooth.', alt: 'Engineers flushing and lubricating a horizontal tree assembly' },
          { src: '/assets/wellhead_maintenance/db276577-68fb-45c6-b05a-ff6377a6e39e.JPG', title: 'Instrumentation Calibration', text: 'Engineers performing gate and seat operation.', alt: 'Field crew calibrating wellhead gauges and control panel' },
          { src: '/assets/wellhead_maintenance/aa5884f4-4542-408b-8850-a213c30fdb2f.JPG', title: 'Integrity Verification', text: 'Inspectors review the tree after service to confirm valve integrity before returning to production.', alt: 'Maintenance crew inspecting Christmas tree valves after service' }
        ]
      },
      {
        id: 'leak-sealing-and-greasing-valves',
        title: 'Leak Sealing & Greasing Valves',
        description: 'Specialized leak sealing and valve greasing services using RS Clare\'s globally recognized advanced lubricants and application equipment.',
        overview: 'Calaya has a patent right from RS Clare, a globally recognized manufacturer of advanced lubricants, supplying high-performance greases and application equipment to the oil and gas, rail, marine, industrial and thermoplastics markets we serve. Calaya Engineering Services Limited are constantly evolving and adapting to the demands of our customers and the fluctuations of the Oil & Gas industry, demonstrating our flexibility and desire to provide seamless services.',
        services: [
          { title: 'Advanced Lubricants and sealants', text: 'Utilising RS Clare\'s high performance greases and advanced lubricant technology, featuring 601 and 701 lubricants for superior valve maintenance and leak sealing.' },
          { title: 'Professional Application Equipment', text: 'State-of-the-art application equipment from RS Clare for precise and efficient valve greasing and leak sealing operations.' },
          { title: 'Multi-Industry Expertise', text: 'Comprehensive experience across oil and gas, rail, marine, industrial and thermoplastics markets, providing versatile solutions.' },
          { title: 'Adaptive Service Solutions', text: 'Constantly evolving and adapting to customer demands and industry fluctuations, demonstrating flexibility and commitment to seamless service delivery.' }
        ],
        features: [
          'RS Clare Patent Rights',
          'Advanced Lubricants and sealants',
          'Global Recognition',
          'Multi-Industry Expertise'
        ],
        benefits: [
          'RS Clare patent rights and global recognition',
          'High-performance greases and advanced lubricants',
          'Multi-industry market expertise',
          'Flexible and adaptive service approach'
        ],
        photos: [
          { src: '/assets/wellhead_leak_sealing/wellhead_sealing1.jpeg', title: 'RS Clare Lubricant Suite', text: 'RS Clare sealant cartridges and pumps staged for rapid response on problematic valves.', alt: 'Close-up of RS Clare lubricant canisters used for leak sealing' },
          { src: '/assets/leak_sealing/PHOTO-2025-11-10-09-50-11.jpg', title: 'Valve Leak Sealing Product', text: '701 Sealant used for valve leak sealing.', alt: 'Technician injecting sealant into a live Christmas tree valve' },
          { src: '/assets/leak_sealing/PHOTO-2025-11-10-09-50-11 4.jpg', title: 'Leak Sealing and Valve Lubricants', text: 'RS Clare Products for Leak Sealing and Valve Lubricant.', alt: 'Portable pump unit greasing a valve body on location' },
          { src: '/601.JPG', title: 'Valve Lubricant 601', text: '601 Sealant used for valve lubrication.', alt: 'RS Clare Valve Lubricant 601 drum with safety labels' }
        ]
      }
    ],
    technologies: [
      'rs-clare',
      'evergreen-energy',
      'ts-nano',
      'thru-tubing',
      'integrity-insitu',
      'dhvi',
      'score-global',
      'quantum-downhole'
    ]
  },
  {
    slug: 'inspection',
    title: 'Inspection services',
    intro: 'Professional inspection and non-destructive testing services for industrial equipment and facilities.',
    hero: { src: '/assets/heroes/inspection-4k.jpg', alt: 'Technician taking a reading during an equipment inspection' },
    sections: [
      {
        id: 'statutory-inspection',
        title: 'Statutory Inspection',
        description: 'Comprehensive regulatory compliance inspections ensuring safety, integrity, and adherence to industry standards for pressure vessels, lifting equipment, and safety systems.',
        overview: 'Calaya Engineering provides comprehensive statutory inspection services to ensure your facilities and equipment meet all regulatory requirements and industry standards. Our certified inspectors conduct thorough examinations of pressure vessels, lifting equipment, and safety systems to maintain operational integrity and regulatory compliance. We work closely with regulatory authorities to ensure your operations remain compliant while maximizing safety and efficiency.',
        services: [
          { title: 'Pressure Vessel Inspection', text: 'Thorough examination of pressure vessels, tanks, and containment systems to ensure structural integrity and compliance with ASME, API, and local regulatory standards.' },
          { title: 'Lifting Equipment Certification', text: 'Comprehensive inspection and certification of cranes, hoists, slings, and lifting accessories to ensure safe operation and regulatory compliance.' },
          { title: 'Safety System Validation', text: 'Inspection and testing of safety systems including emergency shutdown systems, fire protection equipment, and gas detection systems.' },
          { title: 'Regulatory Compliance Audit', text: 'Complete assessment of facility compliance with local, national, and international regulations including documentation review and gap analysis.' },
          { title: 'Risk Assessment Services', text: 'Professional risk evaluation and hazard identification services to develop comprehensive safety management programs and mitigation strategies.' }
        ],
        features: [
          'Pressure Vessel Inspections',
          'Lifting Equipment Certification',
          'Safety System Validation',
          'Regulatory Compliance Assessment',
          'Documentation & Reporting',
          'Risk Assessment & Mitigation',
          'Emergency Response Planning',
          'Continuous Monitoring Programs'
        ],
        benefits: [
          'Full regulatory compliance assurance',
          'Enhanced safety and risk mitigation',
          'Certified professional inspectors',
          'Comprehensive documentation and reporting'
        ],
        photos: []
      },
      {
        id: 'manual-ndt',
        title: 'Manual NDT',
        description: 'Traditional non-destructive testing methods including visual testing, penetrant testing, magnetic particle testing, ultrasonic testing, and radiographic testing for comprehensive material evaluation.',
        overview: 'Our manual NDT services utilize proven testing methodologies to detect surface and subsurface defects in materials and welds without causing damage to the inspected components. Our Level II and Level III certified technicians employ a wide range of traditional NDT techniques to ensure the integrity and reliability of your critical equipment and structures.',
        services: [
          { title: 'Visual Testing (VT)', text: 'Comprehensive visual inspection using advanced lighting, magnification, and borescope equipment to identify surface defects, corrosion, and structural anomalies.' },
          { title: 'Penetrant Testing (PT)', text: 'Surface-breaking defect detection using liquid penetrant methods suitable for non-porous materials including metals, ceramics, and composites.' },
          { title: 'Magnetic Particle Testing (MT)', text: 'Detection of surface and near-surface discontinuities in ferromagnetic materials using magnetic fields and magnetic particle indication.' },
          { title: 'Ultrasonic Testing (UT)', text: 'High-frequency sound wave testing for internal defect detection, thickness measurement, and material characterization in metals and composites.' },
          { title: 'Radiographic Testing (RT)', text: 'X-ray and gamma-ray inspection for internal defect visualization and dimensional analysis of welds and castings.' }
        ],
        features: [
          'Visual Testing (VT)',
          'Penetrant Testing (PT)',
          'Magnetic Particle Testing (MT)',
          'Ultrasonic Testing (UT)',
          'Radiographic Testing (RT)',
          'Eddy Current Testing (ECT)',
          'Weld Quality Assessment'
        ],
        benefits: [
          'Certified Level II & III technicians',
          'Comprehensive defect detection capabilities',
          'Industry-standard testing procedures',
          'Detailed inspection reports and documentation'
        ],
        photos: []
      },
      {
        id: 'advanced-ndt',
        title: 'Advanced NDT',
        description: 'Cutting-edge inspection technologies including Phased Array Ultrasonic Testing (PAUT), Time of Flight Diffraction (TOFD), Magnetic Flux Leakage (MFL), and digital radiography for superior defect detection and analysis.',
        overview: 'Calaya Engineering\'s advanced NDT services utilize state-of-the-art inspection technologies to provide superior defect detection, characterization, and analysis capabilities. Our advanced techniques offer higher sensitivity, faster inspection speeds, and more detailed data collection compared to traditional methods, enabling more accurate assessment of material integrity and predictive maintenance planning.',
        services: [
          { title: 'Phased Array Ultrasonic Testing (PAUT)', text: 'Advanced ultrasonic testing using multiple element arrays for rapid, high-resolution imaging and accurate defect sizing in complex geometries and challenging access areas.' },
          { title: 'Time of Flight Diffraction (TOFD)', text: 'Precision ultrasonic technique for crack detection and sizing with superior accuracy for weld inspection and corrosion mapping applications.' },
          { title: 'Magnetic Flux Leakage (MFL)', text: 'Pipeline and tank inspection technology for rapid corrosion and defect detection over large surface areas with detailed mapping and analysis capabilities.' },
          { title: 'Digital Radiography (DR/CR)', text: 'Advanced radiographic inspection using digital detectors for enhanced image quality, faster processing, and improved defect detection sensitivity.' },
          { title: '3D Laser Scanning', text: 'High-precision dimensional measurement and geometric analysis for deformation monitoring, corrosion mapping, and as-built documentation.' },
          { title: 'Automated Inspection Systems (RMS, Machone, Arix)', text: 'Robotic and automated inspection solutions for consistent, repeatable testing in challenging environments with real-time data collection and analysis.' }
        ],
        features: [
          'Phased Array Ultrasonic Testing (PAUT)',
          'Time of Flight Diffraction (TOFD)',
          'Magnetic Flux Leakage (MFL)',
          'Digital Radiography (DR/CR)',
          '3D Laser Scanning',
          'Thermal Imaging Analysis',
          'Automated Inspection Systems (RMS, Machone, Arix)',
          'Real-time Data Analysis'
        ],
        benefits: [
          'Superior defect detection sensitivity',
          'Faster inspection speeds and efficiency',
          'Advanced data analysis and reporting',
          'Automated and robotic inspection capabilities'
        ],
        photos: []
      }
    ],
    technologies: [
      'arix',
      'sound-wave-inspection',
      'cokebusters',
      'sonomatic',
      'tck-w',
      'oss-environ',
      'ip-pipeline',
      '12s'
    ]
  },
  {
    slug: 'pipeline-construction',
    title: 'Pipeline construction',
    intro: 'Pipeline laying, fabrication and hot tapping for onshore and offshore oil and gas infrastructure.',
    hero: { src: '/assets/heroes/pipeline-construction-4k.jpg', alt: 'Pipework at a gas processing station' },
    sections: [
      {
        id: 'pipeline-laying-construction',
        title: 'Pipeline Laying/Construction',
        description: 'Comprehensive pipeline laying, construction, and fabrication services for onshore and offshore oil and gas infrastructure projects.',
        overview: 'Our pipeline laying, construction, and fabrication services provide comprehensive solutions for onshore and offshore oil and gas infrastructure projects. We deliver end-to-end pipeline construction services from design and engineering through fabrication, installation, and commissioning, ensuring optimal performance, safety, and regulatory compliance.',
        services: [
          { title: 'Pipeline Design & Engineering', text: 'Professional pipeline design and engineering services including route selection, stress analysis, material selection, and construction planning for optimal pipeline performance.' },
          { title: 'Onshore Pipeline Construction', text: 'Complete onshore pipeline construction services including excavation, welding, coating, backfilling, and testing with full project management and quality assurance.' },
          { title: 'Offshore Pipeline Installation', text: 'Specialized offshore pipeline installation services including subsea laying, riser installation, and tie-in operations using advanced marine construction techniques.' },
          { title: 'Pipeline Fabrication', text: 'Professional pipeline fabrication services including spool piece manufacturing, fitting preparation, and pre-construction assembly with quality control and testing.' }
        ],
        features: [
          'Pipeline Design & Engineering',
          'Onshore Pipeline Construction',
          'Bunkering Point Removal',
          'Offshore Pipeline Installation',
          'Pipeline Fabrication Services',
          'Quality Control & Testing',
          'Project Management',
          'Safety Compliance',
          'Environmental Protection'
        ],
        benefits: [
          'End-to-end pipeline construction solutions',
          'Professional project management',
          'Quality assurance and testing',
          'Safety and environmental compliance',
          'Advanced construction techniques',
          'Comprehensive engineering support'
        ],
        photos: []
      },
      {
        id: 'hot-tapping-services',
        title: 'Hot Tapping Services',
        description: 'Specialized hot tapping services for live pipeline connections and modifications without interrupting operations, ensuring minimal downtime and maximum safety.',
        overview: 'Our hot tapping services provide specialized solutions for live pipeline connections and modifications without interrupting operations. We utilize advanced hot tapping technology, comprehensive safety protocols, and experienced personnel to ensure safe, efficient, and reliable pipeline modifications with minimal downtime and maximum safety.',
        services: [
          { title: 'Live Pipeline Connections', text: 'Professional hot tapping services for live pipeline connections including branch connections, tie-ins, and lateral connections without service interruption.' },
          { title: 'Pipeline Modifications', text: 'Specialized pipeline modification services including valve installations, meter connections, and system upgrades performed on live pipelines with advanced hot tapping techniques.' },
          { title: 'Bypass Operations', text: 'Comprehensive bypass operations and temporary pipeline installations to facilitate hot tapping operations while maintaining continuous service to customers.' },
          { title: 'Pressure Control Services', text: 'Advanced pressure control services during hot tapping operations including isolation, pressure monitoring, and system protection to ensure safe and reliable operations.' }
        ],
        features: [
          'Live Pipeline Connections',
          'Pipeline Modifications',
          'Bypass Operations',
          'Pressure Control',
          'Safety Protocols',
          'Emergency Services',
          'Quality Assurance',
          'Documentation & Reporting'
        ],
        benefits: [
          'Minimal operational downtime',
          'Safe live pipeline operations',
          'Advanced hot tapping technology',
          'Comprehensive safety protocols',
          'Emergency response capabilities',
          'Professional project execution'
        ],
        photos: [
          { src: '/assets/hottapping/Screenshot 2025-11-11 at 23.06.32.png', title: 'Hot Tap Preparation', text: 'Field crew assembles the tapping head and containment shell ahead of the live line penetration.', alt: 'Technicians preparing hot tapping equipment on a live pipeline' },
          { src: '/assets/hottapping/Screenshot 2025-11-11 at 23.06.59.png', title: 'Machine Alignment', text: 'Hot tapping machine aligned and torqued in place to keep full-pressure containment during the cut.', alt: 'Hot tapping machine aligned on pressurised pipeline' },
          { src: '/assets/hottapping/Screenshot 2025-11-11 at 23.07.09.png', title: 'Live Monitoring', text: 'Pressure gauges and bleed ports monitored throughout the cut to maintain safe operating parameters.', alt: 'Technicians monitoring pressure gauges during hot tapping' },
          { src: '/assets/hottapping/Screenshot 2025-11-11 at 23.07.27.png', title: 'Branch Commissioning', text: 'Completed branch connection showing isolation valves ready for tie-in and commissioning.', alt: 'Completed hot tap branch connection with isolation valves installed' },
          { src: '/assets/hottapping/Screenshot 2025-11-11 at 23.07.43.png', title: 'Assembly Inspection', text: 'Inspection of the mounted hot tap assembly and reinforcement fittings before opening the valve.', alt: 'Technicians inspecting a mounted hot tap assembly' },
          { src: '/assets/hottapping/Screenshot 2025-11-11 at 23.06.45.png', title: 'Containment Setup', text: 'Support structures and containment installed to stabilise the hot tapping operation on the live line.', alt: 'Hot tapping team setting up containment and support structures' }
        ]
      }
    ],
    technologies: [
      'field-joint-robot',
      'ip-pipeline',
      'team'
    ]
  },
  {
    slug: 'corrosion-management',
    title: 'Corrosion management',
    intro: 'Internal corrosion monitoring, cathodic protection, and coating defect survey and repair.',
    hero: { src: '/assets/heroes/corrosion-management-4k.jpg', alt: 'Corroded flanges and valves on process pipework' },
    sections: [
      {
        id: 'internal-corrosion-monitoring',
        title: 'Internal Corrosion Monitoring',
        description: 'Advanced internal corrosion monitoring systems and services to detect, assess, and prevent corrosion in pipelines, vessels, and equipment.',
        overview: 'Our internal corrosion monitoring services provide comprehensive solutions for detecting, assessing, and preventing corrosion in pipelines, vessels, and equipment. We utilize advanced monitoring systems, real-time data analysis, and predictive maintenance techniques to ensure optimal asset protection and regulatory compliance.',
        services: [
          { title: 'Real-time Monitoring Systems', text: 'Advanced real-time corrosion monitoring systems with continuous data collection and analysis for immediate corrosion detection and assessment.' },
          { title: 'Corrosion Detection Technology', text: 'State-of-the-art corrosion detection technology including electrical resistance probes, linear polarization resistance, and ultrasonic monitoring systems.' },
          { title: 'Data Analysis & Reporting', text: 'Comprehensive data analysis and reporting services with detailed corrosion rate calculations, trend analysis, and predictive maintenance recommendations.' },
          { title: 'Risk Assessment & Mitigation', text: 'Professional risk assessment services to identify corrosion risks and implement effective mitigation strategies for optimal asset protection.' }
        ],
        features: [
          'Real-time Corrosion Monitoring',
          'Advanced Detection Systems',
          'Data Analysis & Reporting',
          'Predictive Maintenance',
          'Risk Assessment',
          'Compliance Monitoring',
          'Custom Monitoring Solutions',
          '24/7 System Support'
        ],
        benefits: [
          'Early corrosion detection and prevention',
          'Real-time monitoring and data analysis',
          'Reduced maintenance costs',
          'Enhanced asset lifespan',
          'Regulatory compliance assurance',
          'Predictive maintenance capabilities'
        ],
        photos: [
          { src: '/assets/internal_corrosion_monitering/itm1.jpg', title: 'Professional Field Inspection', text: 'Industrial worker performing internal corrosion monitoring inspection on pipeline systems using specialized equipment.', alt: 'Internal Corrosion Monitoring Field Operations' },
          { src: '/assets/internal_corrosion_monitering/itm2.jpg', title: 'Advanced Monitoring Systems', text: 'Professional technicians operating sophisticated corrosion monitoring equipment on industrial pipeline infrastructure.', alt: 'Advanced Corrosion Monitoring Equipment' },
          { src: '/assets/internal_corrosion_monitering/itm3.jpg', title: 'Corrosion Detection & Analysis', text: 'Specialized corrosion detection equipment and analysis tools in action during pipeline maintenance operations.', alt: 'Industrial Corrosion Detection Analysis' }
        ]
      },
      {
        id: 'cathodic-protection-services',
        title: 'Cathodic Protection Services',
        description: 'Comprehensive cathodic protection systems and services for pipelines, tanks, and structures to prevent corrosion and ensure long-term asset integrity.',
        overview: 'CALAYA has been providing successful cathodic protection solutions to the Oil, Gas, Petrochemical, Water and Power Industries over the last 15 years. Our cathodic protection services provide comprehensive corrosion prevention solutions for pipelines, tanks, and structures. We design, install, monitor, and maintain both impressed current and galvanic anode systems to ensure optimal corrosion protection and long-term asset integrity.',
        services: [
          { title: 'System Design & Installation', text: 'Professional design and installation of cathodic protection systems including impressed current and galvanic anode systems for various applications.' },
          { title: 'Performance Monitoring', text: 'Continuous monitoring of cathodic protection system performance with regular testing, data collection, and system optimization recommendations.' },
          { title: 'Maintenance & Testing', text: 'Comprehensive maintenance and testing services including annual surveys, rectifier maintenance, and system performance evaluations.' },
          { title: 'Emergency Repairs', text: 'Rapid response emergency repair services for cathodic protection systems to ensure continuous corrosion protection and system reliability.' }
        ],
        features: [
          'Impressed Current Systems',
          'Galvanic Anode Systems',
          'System Design & Installation',
          'Performance Monitoring',
          'Maintenance & Testing',
          'System Optimization',
          'Emergency Repairs',
          'Compliance Certification'
        ],
        benefits: [
          '15 years of successful industry experience',
          'Multi-industry expertise (Oil, Gas, Petrochemical, Water, Power)',
          'Comprehensive corrosion prevention',
          'Long-term asset protection',
          'Regulatory compliance',
          'Reduced maintenance requirements',
          'System optimization and efficiency',
          'Emergency response capabilities'
        ],
        applications: [
          'Pipelines - oil, gas, product, water etc.',
          'Above ground storage tanks',
          'Underground storage tanks',
          'Well casings',
          'Sheet and cylindrical piling - land & marine',
          'In plant pipe work',
          'Compressor stations',
          'Concrete Structures - Pipelines, Bridges etc.',
          'Marine Structures - Jetties, Wharves etc.',
          'Cooling water pipe work for Power Station'
        ],
        photos: [
          { src: '/assets/corrosion_management/cathodic_image.jpg', title: 'Cathodic Protection Field Operations', text: 'Professional field workers performing cathodic protection system installation and testing in challenging outdoor environments.', alt: 'Cathodic Protection Field Operations' }
        ]
      },
      {
        id: 'dcvg',
        title: 'DCVG (Coating Defect Survey & Repair)',
        description: 'Advanced DCVG (Direct Current Voltage Gradient) surveys and coating defect repair services for pipeline integrity assessment and maintenance.',
        overview: 'Our DCVG (Direct Current Voltage Gradient) survey and coating defect repair services provide comprehensive pipeline integrity assessment and maintenance solutions. We utilize advanced survey techniques to detect coating defects, assess pipeline integrity, and provide professional repair services to ensure optimal pipeline performance and safety.',
        services: [
          { title: 'DCVG Survey Services', text: 'Professional DCVG survey services for pipeline coating defect detection and integrity assessment using advanced survey equipment and techniques.' },
          { title: 'Coating Defect Assessment', text: 'Comprehensive coating defect assessment and analysis with detailed reporting on defect severity, location, and recommended repair actions.' },
          { title: 'Coating Repair Services', text: 'Professional coating repair services including surface preparation, coating application, and quality assurance to restore pipeline integrity.' },
          { title: 'Pipeline Integrity Analysis', text: 'Detailed pipeline integrity analysis with risk assessment, repair prioritization, and maintenance planning for optimal pipeline performance.' }
        ],
        features: [
          'DCVG Survey Services',
          'Coating Defect Detection',
          'Pipeline Integrity Assessment',
          'Repair Recommendations',
          'Coating Repair Services',
          'Quality Assurance',
          'Documentation & Reporting',
          'Follow-up Monitoring'
        ],
        benefits: [
          'Accurate coating defect detection',
          'Comprehensive pipeline integrity assessment',
          'Professional repair services',
          'Enhanced pipeline safety',
          'Optimized maintenance planning',
          'Regulatory compliance assurance'
        ],
        photos: [
          { src: '/assets/corrosion_management/dvcg1.jpg', title: 'DCVG Survey in Progress', text: 'Professional DCVG survey operations for pipeline coating defect detection and integrity assessment.', alt: 'DCVG Survey Operations' },
          { src: '/assets/corrosion_management/dcvg2.jpg', title: 'DCVG Field Operations', text: 'Advanced DCVG survey equipment and field operations for comprehensive pipeline integrity assessment.', alt: 'DCVG Equipment and Field Work' }
        ]
      }
    ],
    technologies: [
      'c-cube',
      'arix',
      'field-joint-robot'
    ]
  },
  {
    slug: 'facilities-management',
    title: 'Facilities management',
    intro: 'Comprehensive facilities management and maintenance services for industrial operations.',
    hero: { src: '/assets/heroes/facilities-management-4k.jpg', alt: 'Processing facility lit up at dusk' },
    sections: [
      {
        id: 'hvac-electrical-installation-and-maintenance-services',
        title: 'HVAC/Electrical Installation & Maintenance Services',
        description: 'Comprehensive HVAC and electrical installation, maintenance, and repair services for industrial facilities, ensuring optimal system performance and energy efficiency.',
        overview: 'Calaya Engineering Services is able to provide a complete and comprehensive range of solutions for clients wishing to improve their facilities\' operational efficiency or increase the lifespan of their current fleet. At Calaya Engineering Service Limited, we work hard to meet our client\'s demands by hiring only highly qualified technicians and providing excellent air conditioning services. We are proud to meet the HVAC installation, maintenance, and repair needs of residential and commercial clients around the globe.',
        services: [
          { title: 'Direct Expansion Systems', text: 'Direct expansion and chilled water central cooling systems for comfort and process needs, ensuring optimal temperature control and energy efficiency.' },
          { title: 'Precision Air Cooling', text: 'Precision air cooling (PAC) systems for critical applications requiring exact temperature and humidity control.' },
          { title: 'Dehumidifier Systems', text: 'Advanced dehumidifier systems to control moisture levels and maintain optimal environmental conditions.' },
          { title: 'Ventilation Duct Work', text: 'Professional installation and maintenance of ventilation duct work including both rigid and flexible systems.' }
        ],
        features: [
          'HVAC System Installation & Maintenance',
          'Electrical System Installation & Repair',
          'Preventive Maintenance Programs',
          'Energy Efficiency Optimization',
          'Emergency Repair Services',
          'System Upgrades & Modernization',
          'Compliance & Safety Inspections',
          '24/7 Emergency Support'
        ],
        benefits: [
          'Improved facilities operational efficiency',
          'Extended lifespan of current fleet',
          'Highly qualified technicians',
          'Residential and commercial expertise'
        ],
        photos: [
          { src: '/assets/facilities_management/hvac1.jpeg', title: 'HVAC system installation', text: 'Professional installation of industrial HVAC systems.', alt: 'HVAC system installation' },
          { src: '/assets/facilities_management/hvac2.jpeg', title: 'HVAC maintenance services', text: 'Regular maintenance and repair services.', alt: 'HVAC maintenance services' }
        ]
      },
      {
        id: 'grit-and-hydro-blasting-and-coating-services',
        title: 'Grit & Hydro Blasting and Coating Services',
        description: 'Professional surface preparation and coating services using advanced grit and hydro blasting techniques to ensure optimal adhesion and long-lasting protection.',
        overview: 'Grit & Hydro Blasting and Coating are corrosion control activities aimed at checking and restoring the integrity of facilities and equipment to pre-defined standards or specifications. We provide a diverse suite of services to address virtually any surface treatment and protection challenge. From surface treatment and coating in the harshest operating environments to ensuring the safety of your workforce against a potential disaster. We have developed a reputation for high quality and excellent service in the surface preparation and protective coatings industry.',
        services: [
          { title: 'Surface Preparation', text: 'Professional surface preparation services to ensure optimal adhesion and long-lasting protection for industrial equipment and structures in the harshest operating environments.' },
          { title: 'Blasting', text: 'Advanced grit and hydro blasting services for corrosion control activities, checking and restoring the integrity of facilities and equipment to pre-defined standards or specifications.' },
          { title: 'Painting', text: 'High-quality protective coating and painting services to ensure workforce safety against potential disasters and maintain equipment integrity in challenging environments.' },
          { title: 'Quality Assurance', text: 'Comprehensive quality control and inspection services to ensure all surface treatment and protection work meets the highest industry standards and client specifications.' }
        ],
        features: [
          'Grit Blasting Services',
          'Hydro Blasting Services',
          'Surface Preparation',
          'Protective Coating Application',
          'Quality Control & Inspection',
          'Environmental Compliance',
          'Custom Coating Solutions',
          'Project Management'
        ],
        benefits: [
          'Restored facility and equipment integrity',
          'Pre-defined standards and specifications compliance',
          'Workforce safety protection',
          'High quality and excellent service reputation'
        ],
        photos: [
          { src: '/assets/hydroblasting/hydroblasting9.jpeg', title: 'Hydro blasting operations', text: 'High-pressure water blasting for surface preparation.', alt: 'Hydro blasting operations' },
          { src: '/assets/hydroblasting/hydroblasting2.jpeg', title: 'Advanced hydro blasting', text: 'Specialized hydro blasting equipment and techniques.', alt: 'Advanced hydro blasting' },
          { src: '/assets/gritblasting/gritblasting1.jpeg', title: 'Grit blasting services', text: 'Professional grit blasting for surface preparation.', alt: 'Grit blasting services' }
        ]
      },
      {
        id: 'cleaning-of-tanks-test-separator-pipes-and-platform',
        title: 'Cleaning of Tanks, Test Separator, Pipes & Platform',
        description: 'Specialized cleaning services for tanks, test separators, pipelines, and platform equipment to ensure optimal performance and regulatory compliance.',
        overview: 'Calaya\'s Expert Tank Cleaning service team specializes in Cleaning Tanks, Vessels and more. You can count on our highly-skilled personnel and technically advanced equipment to clean your tank or vessel safely and efficiently while exceeding your expectations and maintaining regulatory compliance. We are experienced with tanks that are utilized to store various products including hazardous, nonhazardous chemicals, petrochemicals, petroleum and even food products like milk and grain. From municipal water storage tanks, to power plants, chemical processing plants, food production and fire protection.',
        services: [
          { title: 'Tank Roof Cleaning', text: 'Professional tank roof cleaning, sand blasting and coating services to maintain structural integrity and prevent corrosion.' },
          { title: 'Storage Tank Removal', text: 'Aboveground Storage Tank (AST) and Underground Storage Tank (UST) removal services with proper disposal and environmental compliance.' },
          { title: 'Tank Maintenance & Inspection', text: 'Comprehensive tank maintenance and inspection services to ensure optimal performance and regulatory compliance.' },
          { title: 'Vessel Cleaning', text: 'Expert tank and vessel cleaning services during decommissioning and industrial renovations with specialized equipment and techniques.' },
          { title: 'Utility Cleaning', text: 'Utility manhole and vault cleaning services for municipal water storage tanks, power plants, and industrial facilities.' },
          { title: 'Specialized Cleaning', text: 'Cleaning services for finished product, waste water, chemical, silos, reservoirs, and septic tank systems.' }
        ],
        features: [
          'Tank Cleaning Services',
          'Test Separator Cleaning',
          'Pipeline Cleaning',
          'Platform Equipment Cleaning',
          'Chemical Cleaning Solutions',
          'Mechanical Cleaning Methods',
          'Waste Management',
          'Safety & Environmental Compliance'
        ],
        benefits: [
          'Highly-skilled personnel and advanced equipment',
          'Safe and efficient cleaning processes',
          'Regulatory compliance maintenance',
          'Experience with diverse product types'
        ],
        photos: [
          { src: '/assets/facilities_management/tank_cleaning1.jpg', title: 'Tank cleaning operations', text: 'Advanced tank cleaning with specialized equipment and safety protocols.', alt: 'Tank cleaning operations' },
          { src: '/fluid_driven.png', title: 'Gamajet tank cleaning', text: 'Rotary impingement cleaning, with 360 degrees total cleaning, or 180 degrees for directional machines.', alt: 'Diagram of a fluid-driven Gamajet tank cleaning head', fit: 'contain' }
        ]
      },
      {
        id: 'online-leak-repair',
        title: 'Online Leak Repair',
        description: 'Specialized online leak repair services for pipelines and equipment without interrupting operations, ensuring minimal downtime and maximum efficiency.',
        overview: 'Calaya professionally undertakes online leak repair using the latest repair/sealing methodology in achieving the task. Our team of experienced professionals can seal online leaking points in valves, flanges and other critical equipment without interrupting operations, ensuring minimal downtime and maximum efficiency.',
        services: [
          { title: 'Valve Leak Repair', text: 'Professional online leak repair services for valves using the latest sealing methodology to ensure immediate and effective leak containment.' },
          { title: 'Flange Leak Repair', text: 'Expert online repair services for flange leaks utilizing advanced sealing techniques while maintaining operational continuity.' },
          { title: 'Online Sealing Solutions', text: 'Latest repair and sealing methodology applied by experienced professionals to seal leaking points in critical equipment and systems.' },
          { title: 'Emergency Leak Response', text: 'Rapid response online leak repair services to minimize operational disruption and ensure safety compliance in emergency situations.' }
        ],
        features: [
          'Hot Tapping Services',
          'Leak Detection & Assessment',
          'Online Repair Techniques',
          'Pipeline Isolation',
          'Pressure Testing',
          'Emergency Response',
          'Compliance Documentation',
          '24/7 Emergency Services'
        ],
        benefits: [
          'Latest repair/sealing methodology',
          'Experienced professional team',
          'Online leak sealing capabilities',
          'Minimal operational disruption'
        ],
        photos: [
          { src: '/onlineleak1.JPG', title: 'Online leak repair operations', text: 'Professional leak repair using advanced sealing methodology without operational interruption.', alt: 'Online leak repair operations' },
          { src: '/onlineleak2.JPG', title: 'Advanced leak sealing techniques', text: 'Expert technicians using specialized tools for critical equipment leak repair.', alt: 'Advanced leak sealing techniques' },
          { src: '/onlineleak3.JPG', title: 'Leak containment', text: 'Specialized equipment and techniques for effective leak containment and repair.', alt: 'Leak containment' }
        ]
      }
    ],
    technologies: [
      'team',
      'hullwiper',
      'leak-detection',
      'samoa'
    ]
  },
  {
    slug: 'procurement',
    title: 'Procurement',
    intro: 'Strategic procurement outsourcing for cost reduction and a sharper focus on core competencies.',
    hero: { src: '/assets/heroes/procurement-4k.jpg', alt: 'Offshore platform connected by a bridge at night' },
    sections: [
      {
        id: 'procurement-services',
        title: 'Procurement Services',
        description: 'Strategic procurement outsourcing services to reduce costs and enhance focus on core competencies through effective supply chain management.',
        overview: 'We offer procurement services that provide the equipment and material that meets the ever increasing standards of our clients. The two main objectives of Calaya procurement outsourcing is reduction in cost and tightening of focus on core competencies. Calaya engages in strategic practice of planning for and acquiring the organization\'s current and future materials and service needs through effectively managing the supply base, utilizing ERP to achieve the organizational mission.',
        services: [
          { title: 'Supplier Identification & Selection', text: 'Comprehensive supplier identification, selection, and development services to ensure reliable and high-quality supply chain partners.' },
          { title: 'Negotiation & Contracting', text: 'Expert negotiation and contracting services to secure optimal terms, pricing, and conditions for all procurement activities.' },
          { title: 'Supply Market Research', text: 'In-depth supply market research to identify trends, opportunities, and potential risks in the procurement landscape.' },
          { title: 'Supplier Measurement', text: 'Robust supplier measurement and evaluation systems to ensure consistent quality, delivery, and performance standards.' },
          { title: 'Purchasing Systems Development', text: 'Development and implementation of efficient purchasing systems and processes to streamline procurement operations.' },
          { title: 'Joint Cost Reduction', text: 'Collaborative cost reduction programs conducted jointly with suppliers to achieve mutual benefits and operational efficiency.' }
        ],
        features: [
          'Strategic Procurement Planning',
          'Supplier Identification & Selection',
          'Negotiation & Contracting',
          'Supply Market Research',
          'Supplier Measurement & Development',
          'Cost Reduction Programs',
          'ERP Integration',
          'Strategic Partnership Building'
        ],
        benefits: [
          'Reduction in procurement costs',
          'Enhanced focus on core competencies',
          'Improved supplier relationships',
          'Strategic procurement partnerships',
          'ERP-integrated procurement processes',
          'Competitive advantage through supply chain optimization'
        ],
        photos: [],
        process: ['Material management', 'Category and market insights', 'Supplier qualification management', 'Logistics', 'Supplier and buyer contract management', 'Export compliance', 'Supplier diversity']
      }
    ],
    technologies: [
      'samoa',
      'gm-flow',
      'gas-data',
      'shootfire'
    ]
  },
  {
    slug: 'civil-engineering',
    title: 'Civil engineering',
    intro: 'Planning, design and construction of buildings, water, transport and industrial infrastructure.',
    hero: { src: '/assets/heroes/civil-engineering-4k.jpg', alt: 'Hard hat and drawings on a site desk' },
    sections: [
      {
        id: 'civil-engineering-services',
        title: 'Civil Engineering Services',
        description: 'Calaya Engineering Services Limited offers civil engineering services which include, but are not limited to, the following:',
        overview: 'We cover a vast domain of planning, designing and construction of infrastructure such as commercial and residential buildings; transportation infrastructure including roads, bridges, pipelines, railways; water distribution systems such as dams, canals, and sanitation; environmental infrastructure like landscaping, city planning, parks; industrial infrastructure; construction management; construction engineering and a lot more.',
        services: [
          { title: 'Commercial & Residential Buildings', text: 'Professional planning, design, and construction services for commercial and residential buildings, ensuring structural integrity and compliance with building codes.' },
          { title: 'Water Distribution Systems', text: 'Expert design and construction of water distribution systems including dams, canals, and sanitation infrastructure for efficient water management.' },
          { title: 'Environmental Infrastructure', text: 'Environmental infrastructure development including landscaping, city planning, parks, and sustainable development solutions.' },
          { title: 'Industrial Infrastructure', text: 'Specialized industrial infrastructure planning and construction services tailored to meet specific industrial requirements and standards.' },
          { title: 'Transportation Infrastructure', text: 'Comprehensive transportation infrastructure development including roads, bridges, pipelines, and railways with advanced engineering solutions.' }
        ],
        features: [
          'Commercial & Residential Buildings',
          'Water Distribution Systems',
          'Environmental Infrastructure',
          'Industrial Infrastructure',
          'Construction Management',
          'Construction Engineering',
          'Infrastructure Planning & Design'
        ],
        benefits: [
          'Cost-effective engineering solutions',
          'Efficient construction practices',
          'Comprehensive infrastructure coverage',
          'Budget-conscious project delivery',
          'Professional construction management',
          'Advanced engineering expertise'
        ],
        photos: [
          { src: '/civil1.JPG', title: 'Concrete cutting', text: 'Infrastructure development and construction.', alt: 'Worker cutting concrete with a floor saw' },
          { src: '/civil2.JPG', title: 'Earthworks', text: 'Construction and infrastructure development.', alt: 'Crew and loader moving sand on site' },
          { src: '/civil3.JPG', title: 'Drainage excavation', text: 'Professional construction services.', alt: 'Workers beside an excavator in a drainage trench' },
          { src: '/cilvil4.JPG', title: 'Ground breaking', text: 'Infrastructure and construction management.', alt: 'Hydraulic breaker working in an excavation' }
        ]
      }
    ],
    technologies: []
  },
  {
    slug: 'technical-manpower',
    title: 'Technical manpower',
    intro: 'Skilled engineering professionals for oil and gas operations, maintenance and projects.',
    hero: { src: '/assets/heroes/technical-manpower-4k.jpg', alt: 'Calaya technicians working on a wellhead' },
    sections: [
      {
        id: 'technical-manpower-support-services',
        title: 'Technical Manpower Support Services',
        description: 'Comprehensive technical manpower support services providing skilled engineering professionals for oil and gas operations and maintenance activities.',
        overview: 'Our technical manpower support services provide comprehensive solutions for oil and gas operations by supplying skilled engineering professionals, technicians, and specialists. We ensure that our personnel are highly qualified, experienced, and trained to meet the specific requirements of various oil and gas operations, maintenance activities, and technical projects. Our team is committed to delivering excellence in service delivery while maintaining the highest standards of safety and quality.',
        services: [
          { title: 'Engineering Professionals', text: 'Supply of highly qualified engineering professionals including mechanical, electrical, civil, and petroleum engineers with extensive oil and gas industry experience.' },
          { title: 'Technical Specialists', text: 'Deployment of technical specialists and technicians for specialized operations including instrumentation, automation, process control, and equipment maintenance.' },
          { title: 'Operations Support', text: 'Comprehensive operations support services including plant operations, production optimization, process monitoring, and technical troubleshooting.' },
          { title: 'Maintenance Services', text: 'Professional maintenance services including preventive maintenance, corrective maintenance, equipment overhauls, and technical inspections.' }
        ],
        features: [
          'Skilled Engineering Professionals',
          'Oil & Gas Operations Support',
          'Maintenance & Repair Services',
          'Technical Expertise',
          'Quality Assurance',
          'Safety Compliance',
          'Project Management',
          'Flexible Deployment'
        ],
        benefits: [
          'Highly qualified and experienced professionals',
          'Comprehensive technical expertise',
          'Flexible deployment options',
          'Quality assurance and safety compliance',
          'Cost-effective manpower solutions',
          'Reduced recruitment and training overhead'
        ],
        photos: []
      }
    ],
    technologies: []
  }
];

export const getService = (slug) => services.find((service) => service.slug === slug);
