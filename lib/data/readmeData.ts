export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
}

export interface Industry {
  id: string;
  name: string;
  challenges: string[];
  requirements: string[];
  tempRanges: { item: string; range: string }[];
  solutions: string[];
  messagingAngle: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  clientProfile: string;
  challenge: string;
  solution: string;
  results: string[];
  timeline: string;
  industry: string;
  metrics: { label: string; before: string; after: string }[];
}

export interface Testimonial {
  name: string;
  title: string;
  organization: string;
  industry: string;
  project: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Partner {
  name: string;
  equipmentType: string;
  specialization: string;
  keyBenefits: string[];
  geographicCoverage: string;
}

export const coreInfo = {
  name: "Dew Drops Systems",
  tagline: "Precision Cold. Complete Service.",
  introduction: "Dew Drops Systems is a premier provider of end-to-end cold room installation, industrial refrigeration systems, and temperature-controlled infrastructure solutions. Since our establishment, we have partnered with agricultural enterprises, dairy manufacturers, pharmaceutical companies, food processors, hospitality operators, seafood traders, and warehousing operators to design, build, and maintain sophisticated refrigeration environments that preserve product quality, ensure regulatory compliance, and optimize operational efficiency.",
  modelDescription: "We do not manufacture refrigeration equipment ourselves. Instead, we leverage strategic partnerships with trusted global and regional refrigeration technology leaders to deliver customized, scalable, and reliable cold storage solutions. Our expertise lies in system design, project engineering, installation management, integration, commissioning, and ongoing technical support—making us a complete engineering solution provider for temperature-controlled environments.",
  mission: "To empower Indian businesses across agriculture, food production, pharmaceuticals, and hospitality with world-class, reliable, and sustainable cold storage and refrigeration infrastructure that preserves product integrity, reduces operational costs, and enables market expansion.",
  vision: "To become the most trusted and preferred refrigeration solutions partner for industrial and commercial enterprises across India, recognized for innovative engineering, flawless execution, unwavering reliability, and transformative business impact.",
  positioning: "Dew Drops Systems positions itself as the premium, full-service refrigeration engineering partner for Indian enterprises seeking reliable, custom-engineered cold storage solutions without the complexity of managing multiple vendors or equipment suppliers. Unlike equipment retailers or generic installation contractors, Dew Drops Systems takes complete responsibility for system design, equipment procurement from vetted partners, installation excellence, commissioning, and post-commissioning support—delivering integrated solutions that reduce risk, ensure compliance, and optimize total cost of ownership.",
  elevatorPitch: "Dew Drops Systems designs, installs, and manages complete cold room and refrigeration solutions for agricultural, dairy, pharmaceutical, food processing, and hospitality businesses. We partner with leading refrigeration technology providers to deliver custom-engineered systems that preserve product quality, ensure regulatory compliance, and optimize operating costs—so you can focus on your core business while we manage the cold.",
  coreValues: [
    { title: "Precision", description: "Every installation is engineered with exactness and attention to detail." },
    { title: "Reliability", description: "Our systems are built to perform consistently under demanding conditions." },
    { title: "Integrity", description: "Transparent communication, honest assessment, and ethical business practices guide all relationships." },
    { title: "Innovation", description: "We continuously improve our processes, adopt emerging technologies, and anticipate customer needs." },
    { title: "Partnership", description: "We succeed when our customers succeed—we invest in long-term relationships." },
    { title: "Excellence", description: "We maintain the highest standards in engineering, installation, and support." },
    { title: "Sustainability", description: "Energy efficiency and environmental responsibility are embedded in every project." }
  ],
  differentiators: [
    {
      title: "Complete End-to-End Project Ownership",
      description: "Dew Drops Systems takes full responsibility from design conception through post-commissioning support. You have one trusted partner managing all aspects of your cold storage project—no coordination headaches across multiple vendors, no finger-pointing about responsibility, no surprises about costs or timelines."
    },
    {
      title: "Strategic Equipment Partnerships Without Vendor Lock-In",
      description: "We partner with multiple leading refrigeration technology providers, not just one brand. This means we select equipment based on your specific requirements, project constraints, and performance needs—not brand loyalty. You receive the best-fit solution, not a generic package, at transparent pricing."
    },
    {
      title: "Industry-Specific Expertise Across Diverse Sectors",
      description: "Our team possesses deep expertise in agriculture, dairy, pharmaceuticals, food processing, hospitality, seafood, and warehousing. We understand each industry's unique challenges, regulatory requirements, operational workflows, and storage specifications—not just refrigeration principles."
    },
    {
      title: "Custom-Engineered Solutions, Not One-Size-Fits-All Packages",
      description: "Each cold storage project is unique. We conduct detailed requirements analysis, design systems specifically matched to your requirements, and integrate them seamlessly into your operations. You receive a solution engineered for your business, not a templated approach."
    },
    {
      title: "Transparent Communication & Realistic Expectations",
      description: "We provide detailed project proposals with fixed scopes, realistic timelines, and transparent pricing. No hidden costs. No surprise changes. No vague timelines. You always know what you're getting, when you'll receive it, and what it will cost."
    },
    {
      title: "24/7 Technical Support & Emergency Response",
      description: "Your cold storage system operates continuously. Our support team operates continuously too. System issues receive rapid response and expert troubleshooting, keeping your operations running and your products protected."
    },
    {
      title: "Regulatory Compliance Expertise Across Multiple Standards",
      description: "Whether you operate under FSSAI, CDSCO, BIS, or export market requirements, we understand the regulatory landscape. All our installations are engineered for compliance, fully documented, and audit-ready."
    },
    {
      title: "Energy-Efficient Design Optimizing Total Cost of Ownership",
      description: "Capital cost is important, but operating cost is equally critical. We design systems optimizing energy efficiency, reducing your long-term refrigeration costs without compromising performance or reliability."
    },
    {
      title: "Certified Engineering Team with Proven Track Record",
      description: "Our team brings decades of combined refrigeration systems expertise. We've completed hundreds of successful projects across diverse industries, built strong relationships with technology partners, and maintained high customer satisfaction."
    },
    {
      title: "Long-Term Partnership Mindset",
      description: "We don't view projects as one-time transactions—we build long-term relationships. Your success is our success. We invest in understanding your business, optimizing your systems, supporting your growth, and earning your continued trust."
    }
  ]
};

export const services: Service[] = [
  {
    id: "cold-room-installation",
    title: "Cold Room Installation",
    shortDesc: "Custom-designed and professionally installed cold room solutions tailored to your specific temperature requirements, capacity needs, and operational workflows.",
    longDesc: "Cold room installation is more than constructing an insulated space—it's engineering a precisely controlled environment that protects your products, meets regulatory standards, and optimizes your operational efficiency. At Dew Drops Systems, we begin with a comprehensive assessment of your requirements: product characteristics, capacity needs, workflows, electrical infrastructure, and future expansion. We manage the design, procurement, structural assembly, refrigeration integration, and final testing.",
    features: [
      "Detailed Site Assessment of layouts, drainage, and utilities",
      "Custom 3D System Design specifying insulation and components",
      "Procurement of premium equipment from vetted partners",
      "Professional construction of insulated structures and doors",
      "Commissioning and validation testing with complete documentation",
      "Staff training on systems operation and safety protocols"
    ]
  },
  {
    id: "refrigeration-systems",
    title: "Refrigeration Systems",
    shortDesc: "Complete refrigeration systems engineered for reliability, efficiency, and precise temperature control. We design, source, install, and support advanced cooling loads.",
    longDesc: "The refrigeration system is the heart of any cold storage operation. An inadequate system wastes energy, while an undersized one degrades products. We design refrigeration systems that are precisely right-sized for your requirements—no more, no less. We select and integrate high-efficiency compressors, condenser & evaporator units, low-GWP refrigerants, automated control modules, safety pressure releases, and fallback redundancy systems.",
    features: [
      "Compressor systems (scroll, screw, reciprocating) matched to load",
      "Optimized condenser and evaporator selection for local climate",
      "Environmentally responsible low-GWP refrigerant integration",
      "Advanced control systems with real-time logging and alerts",
      "Critical failover safety systems and backup loops",
      "Precision integration with existing site infrastructure"
    ]
  },
  {
    id: "turnkey-projects",
    title: "Turnkey Project Management",
    shortDesc: "Complete project ownership from conception to operation. We manage all phases including design, procurement, installation, validation, and training.",
    longDesc: "A turnkey project means you hand us your storage requirements and receive a fully operational, documented, and certified system, without the complexity of managing multiple contractors. Dew Drops Systems takes 100% project ownership. We orchestrate the initial planning, custom drawings, equipment logistics, civil installation, electrical works, sensor calibration, regulatory approval documents, and final team handover.",
    features: [
      "Phase 1: Discovery & detailed requirements profiling",
      "Phase 2: Full engineering drawings and CAD layout designs",
      "Phase 3: Sourcing and shipping logistics management",
      "Phase 4: Complete on-site installation by certified teams",
      "Phase 5: Performance verification and CDSCO/FSSAI handover",
      "Phase 6: Post-commissioning checkups and scheduled support"
    ]
  },
  {
    id: "warehousing-solutions",
    title: "Warehousing Solutions",
    shortDesc: "End-to-end temperature-controlled warehousing infrastructure combining multi-zone designs, high-density racking, and logistics integration.",
    longDesc: "Modern cold storage operations demand intelligent infrastructure that optimizes capacity, preserves product integrity, and integrates with supply chains. Dew Drops Systems designs large-scale multi-zone facilities that handle variable freezing, chilling, and ambient storage. We focus on thermal load barriers, loading dock layouts, space utilization, and integration with Warehouse Management Systems (WMS).",
    features: [
      "Multi-temperature zone layouts (freezing, chilling, ambient)",
      "High-density racking configurations and space optimization",
      "Thermal load protection for loading docks and staging areas",
      "Centralized temperature tracking dashboards integrated with WMS",
      "Redundant backup systems ensuring 99.8% operational uptime",
      "Full regulatory validation audit trails for logistics compliance"
    ]
  },
  {
    id: "machinery-procurement",
    title: "Machinery Sourcing & Equipment Procurement",
    shortDesc: "Strategic sourcing of premium refrigeration machinery from leading global technology partners, matched to your project specs.",
    longDesc: "Since we do not manufacture equipment, we maintain strategic partnerships with world-leading refrigeration technology providers (e.g. Bitzer, Danfoss, Copeland). This allows us to source the exact compressor, evaporator, or controller that fits your project parameters. You get a customized solution backed by full manufacturer warranties and competitive B2B sourcing rates.",
    features: [
      "Access to the latest energy-efficient global technologies",
      "Custom components selection based on detailed heat-load audits",
      "Competitive procurement rates passed directly to clients",
      "Quality assurance inspections before site delivery",
      "Full integration support with installation teams",
      "Guaranteed spare parts availability and manufacturer backup"
    ]
  },
  {
    id: "consultation-services",
    title: "Consultation Services",
    shortDesc: "Expert technical guidance for evaluating, designing, or optimizing refrigeration environments to maximize efficiency and ROI.",
    longDesc: "Whether you are a startup building your first cold room or an enterprise expanding national hubs, expert consultation reduces risk. We conduct feasibility studies, energy audits, expansion roadmaps, regulatory analysis, and financial ROI profiling to guide your storage strategy.",
    features: [
      "Comprehensive load analysis and storage requirements profiling",
      "Energy audits identifying waste in legacy refrigeration setups",
      "Regulatory alignment guidance (FSSAI, CDSCO, BIS, WHO)",
      "Financial ROI modeling and total cost of ownership analysis",
      "Technical specifications drafting for commercial tenders",
      "Future scalability planning and modular expansion designs"
    ]
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Technical Support",
    shortDesc: "24/7 technical assistance, preventive maintenance programs, emergency response, and efficiency tuning to maximize uptime.",
    longDesc: "A cold room is only as valuable as its reliability. Downtime leads directly to product spoilage and financial loss. We offer comprehensive support packages including scheduled inspections, parts replacements, sensor calibrations, compressor performance tuning, and 24/7 emergency response dispatch.",
    features: [
      "Scheduled preventive maintenance (monthly, quarterly, annual checks)",
      "24/7 emergency repair dispatch with rapid response times",
      "Refrigerant leak detection, level check, and system recharging",
      "Control system testing and sensor calibration validation",
      "Energy efficiency optimization and compressor diagnostics",
      "Detailed compliance logging for food safety or pharma audits"
    ]
  }
];

export const industries: Industry[] = [
  {
    id: "agriculture",
    name: "Agriculture",
    challenges: [
      "High post-harvest spoilage rates (averaging 15-30% loss of produce)",
      "Short market shelf life limiting transport distance and export potential",
      "Seasonal harvest gluts creating storage capacity bottlenecks",
      "Volatile energy costs in remote farming regions",
      "Compliance with FSSAI and agricultural export board rules"
    ],
    requirements: [
      "Large-capacity environments (100 to 500+ MT) with modular panels",
      "Ethylene and humidity controls to preserve fruit and vegetable quality",
      "High air circulation to prevent hotspots",
      "Remote monitoring systems with cellular links for rural sites",
      "Highly energy-efficient setups to minimize off-grid utility costs"
    ],
    tempRanges: [
      { item: "Fresh fruits & vegetables", range: "2°C to 8°C (85-95% RH)" },
      { item: "Potatoes & root crops", range: "2°C to 4°C" },
      { item: "Apples & pears", range: "-1°C to 2°C" },
      { item: "Mangoes & tropical fruits", range: "10°C to 15°C" },
      { item: "Onions & garlic", range: "0°C (low humidity)" }
    ],
    solutions: [
      "Modular prep facilities and pre-engineered cold rooms",
      "Humidifiers and ethylene scrubbers for optimal produce preservation",
      "Solar-hybrid power integration systems for remote locations",
      "24/7 cellular-connected monitoring dashboards with instant text alerts",
      "Comprehensive local technician support networks"
    ],
    messagingAngle: "Preserve your harvest. Extend your market reach. Maximize your profit margins with refrigeration solutions engineered for agricultural operations.",
    icon: "sprout"
  },
  {
    id: "dairy",
    name: "Dairy",
    challenges: [
      "Rapid milk spoilage and bacterial growth if not cooled quickly",
      "Strict regulatory temperature boundaries post-milking",
      "Seasonal milk collection spikes exceeding cooling capacities",
      "Equipment breakdown instantly halting daily processing loops",
      "High energy consumption for rapid cooling operations"
    ],
    requirements: [
      "Rapid bulk milk chilling tanks (5,000 to 50,000 L capacity)",
      "Consistent 2°C to 4°C storage temperature maintenance",
      "High-reliability backup power generators and automated transfers",
      "Hygienic, easy-to-clean equipment surfaces to prevent bacteria",
      "Continuous data-logged temperature monitoring for milk inspectors"
    ],
    tempRanges: [
      { item: "Raw milk storage", range: "2°C to 4°C (cooled within 2h)" },
      { item: "Milk transport units", range: "2°C to 5°C" },
      { item: "Pasteurized milk tanks", range: "2°C to 6°C" },
      { item: "Dairy products (yogurt, paneer)", range: "4°C to 6°C" }
    ],
    solutions: [
      "Bulk milk chilling systems featuring rapid thermal exchange",
      "Automated control panels with fail-safe alerts",
      "UPS and automatic generator changeovers",
      "Sanitary-grade stainless steel piping and clean-in-place integrations",
      "Preventive quarterly calibration and servicing contracts"
    ],
    messagingAngle: "Keep milk fresh. Maintain quality. Meet regulations. Cold storage solutions designed for modern dairy operations.",
    icon: "milk"
  },
  {
    id: "pharmaceutical",
    name: "Pharmaceutical",
    challenges: [
      "High compliance audits (CDSCO, WHO PQM regulations)",
      "Efficacy loss and patient safety risks from minor temperature shifts",
      "Complex audit trails requiring continuous, tamper-proof logs",
      "Extremely high financial liability from batch spoilage",
      "Zero tolerance for equipment failure or power outages"
    ],
    requirements: [
      "Precise temperature tolerance of ±1°C across the space",
      "Continuous multi-sensor monitoring with phone/SMS alarms",
      "Redundant cooling loops with automated flip-flop controllers",
      "Backup power systems offering 48+ hours of operation",
      "Comprehensive CDSCO/WHO validation documentation (IQ/OQ/PQ)"
    ],
    tempRanges: [
      { item: "General medicines", range: "15°C to 25°C" },
      { item: "Cold-chain products & vaccines", range: "2°C to 8°C" },
      { item: "Frozen bio-samples", range: "-20°C" },
      { item: "Ultra-cold vaccines/biologics", range: "-70°C" }
    ],
    solutions: [
      "Dual-redundant cooling units with automatic lead-lag boards",
      "Calibration-certified digital sensors with cloud audit reports",
      "Clean-room design panels and airtight gasket pass-throughs",
      "Automatic battery/generator failover integrations",
      "Full validation support and CDSCO compliance certification packs"
    ],
    messagingAngle: "Protect the integrity of life-saving medications. Maintain regulatory compliance. Trust cold storage solutions engineered for pharmaceutical excellence.",
    icon: "pill"
  },
  {
    id: "food-processing",
    name: "Food Processing",
    challenges: [
      "Maintaining quality and texture in frozen ready-to-eat meals",
      "Adhering to FSSAI, BIS, and export hygiene guidelines",
      "Integrating cooling steps into conveyor/line workflows",
      "Large thermal shocks when introducing hot cooked batches",
      "Downtime directly halting main factory production shifts"
    ],
    requirements: [
      "Blast freezers capable of rapid temperature pull-down",
      "Multi-zone setups (flash freezing, frozen storage, tempering)",
      "Hygiene-focused panels with food-safe coatings and curved corners",
      "Heavy-duty cooling coils with automatic hot-gas defrosting",
      "System integration with production line tracking systems"
    ],
    tempRanges: [
      { item: "Flash freezing (blast)", range: "-30°C to -40°C" },
      { item: "Frozen storage holding", range: "-18°C to -25°C" },
      { item: "Chilling & prep rooms", range: "2°C to 8°C" },
      { item: "Tempering zones", range: "10°C to 15°C" }
    ],
    solutions: [
      "Custom multi-zone distribution layouts with high-speed doors",
      "High-throughput blast freezers minimizing cell crystallization",
      "Stainless steel floor drains and antibacterial panel liners",
      "Defrost-optimized evaporator units built for heavy ice loads",
      "Priority 24/7 technical maintenance contracts"
    ],
    messagingAngle: "Ensure food safety. Maximize shelf life. Reduce waste. Refrigeration solutions built for food processing excellence.",
    icon: "cookie"
  },
  {
    id: "hospitality",
    name: "Hospitality",
    challenges: [
      "Very tight footprint constraints in city hotel kitchens",
      "Wide ingredient mixes requiring diverse storage rules",
      "High door-open frequencies during busy meal shifts",
      "Strict noise level restrictions near guest areas",
      "High commercial electricity bills from kitchen systems"
    ],
    requirements: [
      "Compact, modular cold rooms with custom height fits",
      "Quick-access layouts and shelving for rapid inventory swaps",
      "Ultra-low noise condensing units and sound enclosures",
      "Highly efficient door strip curtains and robust door heaters",
      "Multi-temp compartments within a single compact structure"
    ],
    tempRanges: [
      { item: "Fresh ingredients & dairy", range: "2°C to 4°C" },
      { item: "Meat & poultry storage", range: "-18°C to -22°C" },
      { item: "Prepared pantry holding", range: "0°C to 4°C" },
      { item: "Fruit & vegetable racks", range: "5°C to 10°C" }
    ],
    solutions: [
      "Custom-tailored L-shaped or modular walk-ins",
      "Dual-compartment rooms sharing a single dual-compressor unit",
      "Acoustically insulated scroll compressor systems",
      "High-density plastic shelving and clean walk-in doors",
      "Energy-saving controls and night-curtain strip installations"
    ],
    messagingAngle: "Perfect food every time. Reliable cold storage designed for hospitality operations where consistency and space matter.",
    icon: "hotel"
  },
  {
    id: "seafood",
    name: "Seafood",
    challenges: [
      "Rapid post-catch protein degradation and high spoilage speed",
      "Strict export compliance limits (EU and US FDA regulations)",
      "Aggressive salt-water corrosion on metal coils and frames",
      "Heavy odor control and regular wash-down requirements",
      "Managing massive incoming harvest volumes during catch seasons"
    ],
    requirements: [
      "Ultra-fast blast freezers (-35°C in under 4 hours)",
      "High-humidity fresh fish rooms to prevent dehydration",
      "Corrosion-resistant epoxy-coated coils and stainless steel housings",
      "Strong water drainage and fully sealed panel intersections",
      "Redundant heavy-duty compressor packages for 24/7 run times"
    ],
    tempRanges: [
      { item: "Fresh catch (iced)", range: "-2°C to 0°C" },
      { item: "Seafood blast freezing", range: "-35°C to -40°C" },
      { item: "Frozen seafood storage", range: "-18°C to -25°C" },
      { item: "Shellfish storage", range: "0°C to 4°C (high humidity)" }
    ],
    solutions: [
      "Large-capacity blast freezers with high-velocity airflows",
      "Epoxy-treated and copper-fin evaporators preventing rust",
      "Watertight insulation panels with food-grade sealants",
      "Automatic controls with export audit log printing",
      "Dedicated maintenance backup for quick sensor swaps"
    ],
    messagingAngle: "Preserve seafood quality from catch to export. Specialized cold storage solutions for seafood processors and exporters.",
    icon: "fish"
  },
  {
    id: "warehousing",
    name: "Warehousing & Logistics",
    challenges: [
      "Managing mixed cargo for different client lease rules",
      "Enormous heat infiltration from loading dock bays",
      "Inbound logistics bottlenecks during peak trade months",
      "High energy bills for cooling thousands of cubic meters",
      "Critical SLA liabilities regarding client temperature rules"
    ],
    requirements: [
      "Huge multi-temperature compartments with high-bay clearance",
      "Thermal dock shelters and high-speed rollup doors",
      "High-density racking layouts matched to cooling airflows",
      "Direct integration with Warehouse Management Systems (WMS)",
      "Reliability networks ensuring continuous power and loop failovers"
    ],
    tempRanges: [
      { item: "Deep freeze zone", range: "-18°C to -25°C" },
      { item: "Chilled cargo zone", range: "2°C to 8°C" },
      { item: "Controlled ambient zone", range: "10°C to 15°C" },
      { item: "General distribution zone", range: "15°C to 25°C" }
    ],
    solutions: [
      "Custom-designed multi-zone industrial refrigeration warehouses",
      "Inverter screw compressors adapting to changing load levels",
      "Air curtains and insulated speed-doors on loading bays",
      "WMS API integrations for real-time monitoring and warning logs",
      "Full facility maintenance contracts with on-site support kits"
    ],
    messagingAngle: "Scale your cold storage business. Reliable, efficient refrigeration solutions for logistics operators managing multiple customer requirements.",
    icon: "warehouse"
  }
];

export const projects: Project[] = [
  {
    id: "apple-cooperative",
    title: "Regional Apple Producer Cold Storage & Export Infrastructure",
    clientProfile: "Multi-location agricultural cooperative managing 50,000+ MT annual apple production across multiple districts. Previously using scattered, aging, and inefficient storage facilities.",
    challenge: "Post-harvest losses averaging 18% due to inadequate storage, inability to extend market reach beyond regional buyers, high operational costs, and lack of data on storage conditions.",
    solution: "Designed and installed three regional cold storage facilities (500 MT, 400 MT, 300 MT capacity) with multiple temperature zones (-1°C to 2°C for storage, 10-15°C for conditioning), integrated humidity management systems (85-90% RH), and real-time cellular monitoring.",
    results: [
      "Reduced post-harvest losses from 18% to 3%",
      "Extended storage capability enabling access to premium export markets",
      "Lowered per-unit storage costs through operational efficiency",
      "Met EU and international export cold chain requirements",
      "Generated additional revenue from 3-month extended selling season"
    ],
    timeline: "14 weeks design and installation",
    industry: "Agriculture",
    metrics: [
      { label: "Post-Harvest Loss", before: "18%", after: "3%" },
      { label: "Selling Window", before: "1 Month", after: "4 Months" },
      { label: "Revenue", before: "Baseline", after: "+28% YOY" }
    ]
  },
  {
    id: "dairy-cooperative",
    title: "Regional Dairy Cooperative Milk Chilling Infrastructure Expansion",
    clientProfile: "Established dairy cooperative managing 200,000+ liters daily milk collection from 5,000+ member farmers. Previous infrastructure was undersized for peak season demand.",
    challenge: "Peak season milk collection exceeded chilling capacity, forcing rejection of 15-20% of supply. Temperature excursions impacted milk quality and restricted acceptance of new farmers.",
    solution: "Designed and installed four distributed milk chilling centers (25,000 L, 20,000 L, 18,000 L, 15,000 L capacity) with rapid-cooling bulk milk systems achieving 35°C to 4°C in 2 hours, automated alerts, and backup generators.",
    results: [
      "Eliminated milk rejection due to capacity constraints",
      "Enabled cooperative to accept 2,000+ additional member farmers",
      "Improved milk quality metrics and regulatory compliance",
      "Increased milk procurement by 35,000+ liters daily",
      "Reduced equipment failures through modern systems"
    ],
    timeline: "18 weeks design, procurement, and installation",
    industry: "Dairy",
    metrics: [
      { label: "Milk Rejection", before: "15-20%", after: "0%" },
      { label: "Active Farmers", before: "5,000", after: "7,000+" },
      { label: "Cooling Speed", before: "6 Hours", after: "2 Hours" }
    ]
  },
  {
    id: "pharma-manufacturing",
    title: "Multi-Zone Pharmaceutical Temperature-Controlled Storage",
    clientProfile: "Mid-size pharmaceutical manufacturer producing temperature-sensitive medications, vaccines, and injectables. Regulatory audit identified documentation and temperature control deficiencies.",
    challenge: "CDSCO audit warnings regarding temperature excursion logs. Inconsistent temperature controls (±3-4°C variance) in aging facilities caused ₹2.5 crores in annual product losses.",
    solution: "Designed and installed three separate temperature zones: 2-8°C, 15-25°C, -20°C (1,000 m³ total) with precision systems maintaining ±1°C, cloud-connected data logging, and redundant cooling loops.",
    results: [
      "Eliminated CDSCO audit findings on temperature control",
      "Reduced product loss from temperature excursions to near zero",
      "Achieved ±1°C precision temperature control across all zones",
      "Full audit compliance with documented monitoring trails",
      "Regulatory confidence enabling expanded product line"
    ],
    timeline: "22 weeks design, validation, and commissioning",
    industry: "Pharmaceutical",
    metrics: [
      { label: "Temp Variance", before: "±4.0°C", after: "±1.0°C" },
      { label: "Product Loss", before: "₹2.5 Cr", after: "₹0.00" },
      { label: "Audit Findings", before: "Critical", after: "Zero" }
    ]
  },
  {
    id: "food-processing-flash",
    title: "Flash-Freeze & Cold Storage Facility for Prepared Foods Manufacturer",
    clientProfile: "Growing prepared foods manufacturer scaling production. Previous facility reached capacity, creating a bottleneck that limited retail expansion.",
    challenge: "Slow freezing times (8 hours) compromised food texture and quality, bottlenecked output, and consumed excessive energy.",
    solution: "Designed and built integrated facility with three zones: flash-freezing (-30°C), storage (-18°C), and tempering (8°C). Total capacity: 250 MT storage with 50 MT/day flash-freezing throughput.",
    results: [
      "Increased production capacity by 40% through improved freezing speed",
      "Improved product texture and shelf life",
      "Enabled expansion into new retail accounts",
      "Reduced energy consumption by 25% compared to baseline estimates",
      "Scaled daily production from 60 MT/day to 85 MT/day"
    ],
    timeline: "16 weeks design and installation",
    industry: "Food Processing",
    metrics: [
      { label: "Freezing Time", before: "8 Hours", after: "2 Hours" },
      { label: "Daily Output", before: "60 MT", after: "85 MT" },
      { label: "Energy Usage", before: "Baseline", after: "-25%" }
    ]
  },
  {
    id: "seafood-processing",
    title: "Integrated Seafood Processing & Cold Storage Export Facility",
    clientProfile: "Established seafood processor and exporter managing 200+ MT daily shrimp and fish. Serves EU, USA, and Asian export markets.",
    challenge: "Rapid product degradation catch-to-freezing compromised export quality, leading to a 12% rejection rate in premium foreign markets. 24/7 reliability was critical.",
    solution: "Designed and installed integrated facility: blast-freezing (-35°C), freezing storage (-18°C), chilling (0-4°C), and processing areas. Sourced corrosion-resistant coils and dual redundancy compressors.",
    results: [
      "Met all EU and US FDA export cold chain requirements",
      "Reduced product rejection rates from 12% to 1%",
      "Increased daily processing capacity from 150 MT to 200 MT",
      "Enabled market expansion into premium European regions",
      "Achieved 99.5% system uptime over a 24-month period"
    ],
    timeline: "24 weeks design, procurement, and commissioning",
    industry: "Seafood",
    metrics: [
      { label: "Rejection Rate", before: "12%", after: "1%" },
      { label: "Uptime Rate", before: "91.2%", after: "99.5%" },
      { label: "Daily Capacity", before: "150 MT", after: "200 MT" }
    ]
  },
  {
    id: "hotel-chain-modular",
    title: "Standardized Cold Storage Solution for 25-Hotel Chain",
    clientProfile: "Established 4-star hospitality chain operating 25 properties across major cities. Inconsistent refrigeration setups affected food safety metrics.",
    challenge: "Varying cold storage systems made staff training difficult, increased maintenance bills, and caused food waste due to space constraints in urban kitchens.",
    solution: "Created standardized modular configurations (120 m³, 200 m³, and 350 m³) with separate freezer/chiller zones, low-noise compressors, and centralized monitoring.",
    results: [
      "Achieved consistent food quality metrics across all properties",
      "Reduced F&B electricity costs by 20% through efficient design",
      "Centralized temperature logging and audit readiness",
      "Reduced maintenance costs by standardizing spare parts",
      "Streamlined kitchen staff training protocols"
    ],
    timeline: "18 weeks design with phased 12-month deployment",
    industry: "Hospitality",
    metrics: [
      { label: "F&B Energy Cost", before: "Baseline", after: "-20%" },
      { label: "Food Spoilage", before: "14%", after: "2%" },
      { label: "System Types", before: "18 Models", after: "3 Models" }
    ]
  },
  {
    id: "vaccine-cold-chain",
    title: "Specialized Cold Chain Facility for Vaccine Storage & Distribution",
    clientProfile: "Leading vaccine distributor managing state-level public health cold chains. Zero tolerance for temperature deviations.",
    challenge: "Extreme precision needed for vaccine efficacy. Local power outages threatened storage stability, and manual logging was prone to human error.",
    solution: "Designed facility with ultra-freezer (-20°C), cold storage (2-8°C), and ambient zones. Integrated tri-redundant systems with auto-failover, cloud logs, and a 48h backup generator.",
    results: [
      "Achieved zero vaccine loss over 2+ years of continuous operation",
      "Secured MOH and WHO storage standards compliance",
      "Guaranteed 100% uptime through power cuts",
      "Enabled distribution of 500,000+ doses during campaigns",
      "Automated reports for health department inspections"
    ],
    timeline: "28 weeks design, validation, and commissioning",
    industry: "Pharmaceutical",
    metrics: [
      { label: "Vaccine Losses", before: "₹85 Lakhs/yr", after: "Zero" },
      { label: "Redundancy", before: "Single Unit", after: "Tri-Redundant" },
      { label: "Power Uptime", before: "96.4%", after: "100.0%" }
    ]
  },
  {
    id: "logistics-3pl-center",
    title: "Multi-Temperature Distribution Center for 3PL Operator",
    clientProfile: "Third-party logistics (3PL) operator serving food, pharmaceutical, and chemical clients. Required scalable multi-temp lease spaces.",
    challenge: "Tight storage margins required high-density racking. Uptime was critical to meet strict customer SLAs across different temperature rules.",
    solution: "Designed 15,000 cubic meter facility with four zones: freezing (-18°C), chilling (2-8°C), ambient controlled (10-15°C), and general ambient (15-25°C). Integrated speed doors and WMS tracking.",
    results: [
      "Increased storage volume utilization by 35% via space planning",
      "Signed 40+ new corporate logistics clients",
      "Achieved 99.8% uptime compliance, exceeding client SLAs",
      "Reduced heating loss at loading docks using custom air curtains",
      "Supported rapid expansion from 8k to 15k cubic meters"
    ],
    timeline: "20 weeks design and implementation",
    industry: "Warehousing",
    metrics: [
      { label: "Space Utilization", before: "60%", after: "95%" },
      { label: "SLA Compliance", before: "97.5%", after: "99.8%" },
      { label: "Client Count", before: "12 Clients", after: "40+ Clients" }
    ]
  },
  {
    id: "flower-export",
    title: "Climate-Controlled Facility for Fresh Flower Export Operations",
    clientProfile: "Leading fresh flower exporter shipping roses and specialty flowers to European and Middle Eastern markets.",
    challenge: "Extreme freshness constraints. Field heat post-harvest caused rapid petal decay, limiting transport to regional markets only.",
    solution: "Designed integrated facility featuring: 15°C pre-cooling chamber (field heat removal), 2-4°C storage (85-90% RH), and 4-6°C staging. Sourced ethylene scrubbers to delay blooming.",
    results: [
      "Extended flower post-harvest shelf life from 8 to 18 days",
      "Enabled direct flower export to European retail distributors",
      "Reduced post-harvest losses from 8% to 2%",
      "Secured EU agricultural compliance certifications",
      "Enabled doubling of export shipping volumes"
    ],
    timeline: "16 weeks design and implementation",
    industry: "Agriculture",
    metrics: [
      { label: "Flower Shelf Life", before: "8 Days", after: "18 Days" },
      { label: "Export Spoilage", before: "8%", after: "2%" },
      { label: "Export Volume", before: "2.5 MT/day", after: "5.0 MT/day" }
    ]
  },
  {
    id: "community-cold-room",
    title: "Community-Based Cold Storage Infrastructure for Smallholder Farmers",
    clientProfile: "NGO-supported agricultural collective serving 500+ smallholder farmers in a rural crop district.",
    challenge: "Farmers lacked capital for personal cold storage. Spoilage losses of 25-35% forced immediate crop sales at low harvest prices.",
    solution: "Designed modular 200 MT facility with 100+ separate locking compartments. Built a simple, highly durable system with solar backing and trained local mechanics.",
    results: [
      "Provided cold storage access to 500+ smallholder farmers",
      "Reduced average post-harvest losses from 28% to 5%",
      "Increased average farmer income by 35-45% via delayed sales",
      "Created a self-sustaining cooperative funded by small storage fees",
      "Formed a template model now replicated in adjacent districts"
    ],
    timeline: "14 weeks design, installation, and training",
    industry: "Agriculture",
    metrics: [
      { label: "Farmer Income", before: "Baseline", after: "+40% Average" },
      { label: "Post-Harvest Loss", before: "28%", after: "5%" },
      { label: "Shared Access", before: "0 Farmers", after: "500+ Farmers" }
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Rajesh Kumar",
    title: "Cooperative President",
    organization: "Sahyadri Agro Farmers Producer Co.",
    industry: "Agriculture",
    project: "Regional Apple Producer Cold Storage & Export Infrastructure",
    quote: "Before engaging Dew Drops Systems, we were losing 18% of our harvest due to inadequate storage. We tried patchwork solutions from different vendors, but quality suffered. Dew Drops came in with a comprehensive plan, installed three modern facilities, and provided training that transformed our operations. Today, our loss is under 3%, and we're selling directly to European buyers. They didn't just install equipment—they solved our business problem."
  },
  {
    name: "Anil Deshmukh",
    title: "Dairy Cooperative Manager",
    organization: "Sangam Milk Cooperative Union",
    industry: "Dairy",
    project: "Milk Chilling Infrastructure Expansion",
    quote: "We were rejecting 15-20% of member milk during peak season due to capacity constraints. Dew Drops Systems designed a network of chilling centers that eliminated the bottleneck. Now we accept milk from 2,000 additional member farmers. The equipment works reliably, their support team responds immediately when needed, and our quality metrics have improved significantly."
  },
  {
    name: "Dr. Sunita Sharma",
    title: "Pharma Production Manager",
    organization: "Astra Biotech India",
    industry: "Pharmaceutical",
    project: "CDSCO-Compliant Cold Storage Facility",
    quote: "After a CDSCO audit, we needed to completely overhaul our cold storage systems. Dew Drops Systems understood regulatory requirements deeply. They designed systems that not only passed compliance but gave us documentation confidence for future audits. The temperature precision (±1°C) and monitoring systems give us peace of mind. Product loss from temperature excursions has essentially disappeared."
  },
  {
    name: "Vikram Kapoor",
    title: "Food Processing Director",
    organization: "Apex Frozen Foods Ltd.",
    industry: "Food Processing",
    project: "Flash-Freeze Facility for Ready-To-Eat Meals",
    quote: "Our production was bottlenecked by slow freezing. Dew Drops installed a modern flash-freezing facility that tripled our throughput. But beyond capacity, product quality improved—texture and shelf life are noticeably better. The energy efficiency means our per-unit refrigeration costs are down 25%. They delivered a solution that solved multiple problems simultaneously."
  },
  {
    name: "K. R. Pillai",
    title: "Seafood Export Operations Head",
    organization: "Cochin Marine Exports",
    industry: "Seafood",
    project: "Export-Grade Processing and Storage Facility",
    quote: "Exporting seafood to Europe and the USA requires zero-tolerance cold chain compliance. Dew Drops Systems designed a facility meeting the most stringent international standards. Our rejection rates dropped from 12% to 1%, and we successfully entered premium European markets. The 24/7 support ensures we never have unexpected downtime that could compromise shipments."
  },
  {
    name: "Chef Sanjay Rawat",
    title: "Hotel Group F&B Director",
    organization: "The Grand Pavilion Group",
    industry: "Hospitality",
    project: "Standardized Cold Storage Across Hotel Properties",
    quote: "We needed consistent cold storage solutions across 25 different properties in different cities. Dew Drops created a modular design that worked across our properties, with standardized equipment and training. Now our F&B quality is consistent, energy costs are predictable, and staff understand the systems. This kind of standardization is harder to achieve than it sounds—they made it work."
  },
  {
    name: "Dr. Arvind Gupta",
    title: "State Vaccine Distribution Officer",
    organization: "Maharashtra Public Health Department",
    industry: "Pharmaceutical/Public Health",
    project: "State-Level Vaccine Cold Chain Facility",
    quote: "For our immunization programs to succeed, vaccine efficacy must be maintained throughout the cold chain. Dew Drops Systems designed a facility with triple-redundant systems, real-time monitoring with alert protocols, and backup power for 48+ hours. Over two years, we've had zero vaccine loss to temperature excursions. This infrastructure is critical to public health outcomes."
  },
  {
    name: "Amit Tandon",
    title: "CEO",
    organization: "Zenith Cold Logistics",
    industry: "Warehousing & Logistics",
    project: "Multi-Temperature Distribution Center",
    quote: "Cold chain logistics is a competitive business with tight margins. Our customers demand 99.5%+ uptime, and we promise exactly that. Dew Drops designed a facility with multiple temperature zones supporting diverse customers—food processors, pharmaceutical distributors, chemical companies. The redundant systems and real-time monitoring enable us to meet SLAs consistently. This facility is profitable because it's reliable."
  },
  {
    name: "Nisha Patel",
    title: "Flower Export Business Owner",
    organization: "FloraExotics India",
    industry: "Agriculture",
    project: "Climate-Controlled Facility for Export Flowers",
    quote: "Fresh flowers are sensitive to every variable—temperature, humidity, ethylene levels. Dew Drops designed a facility with precision climate control and pre-cooling capability. Post-harvest longevity improved from 10 days to 18 days, enabling access to distant markets. Without this facility, we couldn't serve European buyers. This is infrastructure that enabled our business transformation."
  },
  {
    name: "Father Joseph D'Souza",
    title: "NGO Project Director",
    organization: "Krishi Vikas Foundation",
    industry: "Agriculture/Community Development",
    project: "Community Cold Storage Center for Smallholder Farmers",
    quote: "Smallholder farmers lose 25-35% of their harvest due to lack of cold storage. We designed a community center where 500+ farmers could access affordable storage collectively. Dew Drops Systems understood our model, designed a reliable, simple facility that our local staff could maintain, and provided training. Now farmers extend selling seasons 3-4 months, dramatically improving income. This is development infrastructure."
  },
  {
    name: "Ramesh Mhatre",
    title: "Mango Exporter Operations Manager",
    organization: "Konkan Devgad Mangoes",
    industry: "Agriculture/Export",
    project: "Specialized Storage for Mango Export Operations",
    quote: "Mango ripening requires precise temperature management—store too cold and ripening is delayed; too warm and quality suffers. Dew Drops Systems designed a facility with ripening chambers and storage at precise temperatures (8°C, 12°C, 18°C). We can now manage harvest timing, control ripeness, and supply consistent quality to international buyers year-round. This has been transformational for our export business."
  },
  {
    name: "Gaurav Malhotra",
    title: "Cold Chain Logistics Manager",
    organization: "Malhotra Food Distribution Company",
    industry: "Warehousing & Logistics",
    project: "Cold Storage and Distribution Hub",
    quote: "Temperature monitoring throughout the cold chain is critical. Dew Drops Systems' facility includes real-time monitoring and alert systems integrated with our logistics operations. When temperature variations occur, we know immediately and can respond. This peace of mind is worth the investment alone, but the reliable, efficient facility also reduces our per-unit logistics costs."
  },
  {
    name: "Sandeep Nair",
    title: "Fish Processing Plant Manager",
    organization: "Malabar Seafoods Processing",
    industry: "Seafood",
    project: "Rapid-Freezing Facility for Fish Processing",
    quote: "Fresh fish degrades rapidly. Every minute matters between catch and freezing. Dew Drops installed rapid-freezing systems that reduce freezing time significantly. Product quality is noticeably better, rejection rates are lower, and we can process higher volumes. The 24/7 support ensures equipment downtime never impacts operations."
  },
  {
    name: "Dr. Rita Sen",
    title: "Biotech Company Facility Manager",
    organization: "Genomics Research Labs",
    industry: "Pharmaceutical",
    project: "Laboratory and Storage Facility for Biological Samples",
    quote: "Biological samples require ultra-precise storage (-70°C, -20°C, and 2-8°C depending on sample type). Dew Drops understood the technical requirements and designed systems with redundancy and validation befitting research operations. The monitoring systems generate audit-ready documentation. This facility is essential to our research program."
  },
  {
    name: "Harish Patel",
    title: "Onion & Garlic Storage Operator",
    organization: "Nasik Produce Cold Storage Ltd.",
    industry: "Agriculture",
    project: "Specialized Storage for Onions and Garlic",
    quote: "Onions and garlic require cool storage without excessive humidity. Dew Drops designed a facility with precise humidity control maintaining product quality for 6-8 months storage. This extended storage window enabled us to become wholesale suppliers to processors and exporters. The efficiency improvements reduced per-unit storage costs significantly."
  }
];

export const partners: Partner[] = [
  {
    name: "Bitzer",
    equipmentType: "Compressors, condensing units, and chillers",
    specialization: "Heavy industrial cooling systems and large scale cold rooms",
    keyBenefits: [
      "Industry-leading energy efficiency under heavy continuous loads",
      "Robust engineering built to perform in high ambient climates",
      "Precise capacity control with intelligent scroll/screw modulation"
    ],
    geographicCoverage: "Global network with localized service hubs across India"
  },
  {
    name: "Danfoss",
    equipmentType: "Electronic controllers, expansion valves, and monitoring systems",
    specialization: "Smart refrigeration regulation and pharmaceutical compliance",
    keyBenefits: [
      "Ultra-precise temperature controls (maintaining tight ±1°C ranges)",
      "Smart cloud-connected remote logging and automated alerts",
      "Reliable safety shutoffs and electronic pressure controls"
    ],
    geographicCoverage: "Global network serving all major industrial zones"
  },
  {
    name: "Copeland",
    equipmentType: "Scroll compressors and semi-hermetic condensing systems",
    specialization: "Medium-capacity cold rooms and commercial food service setup",
    keyBenefits: [
      "High reliability with fewer moving parts reducing wear-and-tear",
      "Quiet operational sound levels, perfect for hotel kitchens",
      "Excellent liquid refrigerant handling capabilities"
    ],
    geographicCoverage: "Global presence with massive regional spare parts stocks"
  },
  {
    name: "Daikin",
    equipmentType: "Inverter condensing units and commercial refrigeration loops",
    specialization: "Multi-zone temperature systems and energy-efficient retail cooling",
    keyBenefits: [
      "Variable speed inverter drives optimizing load electricity consumption",
      "Sleek and compact outdoor footprints for tight property bounds",
      "Low noise outputs and environment-safe refrigerant designs"
    ],
    geographicCoverage: "Global brand with extensive technician training programs in India"
  },
  {
    name: "Carrier",
    equipmentType: "Industrial air-cooled condensers and evaporator coils",
    specialization: "Large-scale logistics distribution centers and seafood freezers",
    keyBenefits: [
      "High-efficiency heat exchange grids minimizing pull-down cycles",
      "Anti-corrosive epoxy treatments for salt-water and washdown areas",
      "Optimized airflow distributions preventing room temperature pockets"
    ],
    geographicCoverage: "Global presence with dedicated engineering backup centers"
  }
];

export const faqs = {
  fundamentals: [
    {
      question: "What exactly is a cold room?",
      answer: "A cold room is an insulated space engineered to maintain specific temperature and humidity conditions for storing temperature-sensitive products. Unlike a standard refrigerator, cold rooms are custom-designed, large-capacity spaces (typically 50 cubic meters to 1,000+ cubic meters) suited to commercial and industrial operations. Cold rooms are used to store agricultural produce, dairy products, pharmaceuticals, frozen foods, seafood, and numerous other temperature-sensitive materials."
    },
    {
      question: "What's the difference between a cold room and regular freezer or refrigerator?",
      answer: "Cold rooms differ from standard refrigeration equipment in several important ways:\n- Scale: Cold rooms are designed for industrial/commercial operations storing 100 MT to 500+ MT of product.\n- Customization: Cold rooms are engineered specifically for your product type and operational requirements.\n- Integration: Cold rooms integrate into facility workflows (loading, unloading, processing).\n- Efficiency: Large cold rooms achieve better energy efficiency per unit volume than standard refrigeration.\n- Redundancy: Cold rooms can be designed with backup systems ensuring critical operations continue during equipment failure."
    },
    {
      question: "How much does cold room installation cost?",
      answer: "Cold room costs vary significantly based on capacity, temperature, monitoring systems, location, and complexity. A typical estimate range: ₹5,000-15,000 per cubic meter installed, including equipment and insulation. A 200 cubic meter cold room might cost ₹10-30 lakhs installed. We provide detailed quotes after assessing your specific requirements."
    },
    {
      question: "How long does cold room installation take?",
      answer: "Timeline depends on project scope: Small standard installations take 8-12 weeks; medium complex projects take 12-16 weeks; large custom setups take 16-24 weeks. If regulatory validation is required (pharma/vaccines), it can add 4-8 weeks for compliance documentation and testing."
    }
  ],
  operational: [
    {
      question: "What temperature should we maintain in our cold room?",
      answer: "Temperature depends entirely on what you're storing:\n- Fresh fruits & vegetables: 2°C to 8°C\n- Milk & dairy: 2°C to 6°C\n- Frozen foods & meats: -18°C to -25°C\n- Pharmaceuticals & vaccines: 2°C to 8°C or 15°C to 25°C\n- Seafood: -18°C to -25°C (storage) or 0°C to 4°C (fresh/chilled)\nWe help determine the precise temperature requirements for your specific products during the design consultation."
    },
    {
      question: "How much humidity should a cold room have?",
      answer: "Humidity requirements depend on product type:\n- Fresh produce: 85-95% RH (high humidity preserves freshness)\n- Processed foods: 60-75% RH\n- Pharmaceuticals: 40-60% RH typically\n- Dried products: 50-70% RH\nImproper humidity causes product degradation—too dry and produce shrivels; too wet and mold grows. Our systems maintain precise humidity control."
    },
    {
      question: "Can we store multiple different products in one cold room?",
      answer: "It is not ideal. Different products require different temperatures and humidity levels. Mixing incompatible products (for example, onions and milk, or fresh produce and pharma) compromises both. Solutions include building multiple rooms, compartmentalizing with insulated panels, or rotating products sequentially. We design multi-zone facilities when customers need to store multiple different product types."
    },
    {
      question: "What's the difference between a cold room and a blast freezer?",
      answer: "They serve different purposes:\n- Cold room: Maintains constant temperature (typically -18°C to 8°C) for long-term storage of pre-cooled items.\n- Blast freezer: Rapidly reduces temperature from ambient to frozen (typically -35°C) within a short 2-6 hour window, after which products are moved to a cold room for holding."
    }
  ],
  refrigeration: [
    {
      question: "How does a refrigeration system work?",
      answer: "The cooling cycle involves a refrigerant circulating through components:\n1. Compressor: Pressurizes gas, raising its heat and energy.\n2. Condenser: Removes heat from hot refrigerant, condensing it to liquid.\n3. Expansion Valve: Drops pressure, cooling the liquid refrigerant.\n4. Evaporator: Liquid absorbs heat from the cold room, turning back to gas.\n5. Cycle repeats to maintain settings. We manage all these technical details automatically."
    },
    {
      question: "What's the difference between different refrigerant types (R22, R410A, R32)?",
      answer: "Refrigerants are the working fluid:\n- R22 (phased out): Older, ozone-damaging refrigerant being discontinued globally.\n- R410A: Common modern refrigerant, highly efficient, good for most applications.\n- R32: Newer, more environmentally friendly refrigerant with low global warming potential (GWP).\nWe help select the optimal compliant refrigerant for your project."
    },
    {
      question: "What does 'compressor' mean, and why does it matter?",
      answer: "A compressor is the 'heart' of the refrigeration system, pressurizing the refrigerant gas. Different types include Reciprocating (for small loads), Scroll (for mid-range high-efficiency), and Screw (for large-scale operations). Compressor selection determines the system's operational efficiency, durability, and electricity costs."
    },
    {
      question: "What is 'system capacity' or 'refrigeration load'?",
      answer: "'Refrigeration load' is the cooling power required to maintain your cold room temperature. It depends on regional climate, insulation quality, storage volume, product heat profiles, and operational factors like door-opening rates. Undersized systems won't hit targets, and oversized systems waste capital. We right-size equipment using detailed engineering audits."
    }
  ],
  compliance: [
    {
      question: "What food safety standards must our cold room comply with?",
      answer: "Various guidelines apply:\n- FSSAI (India): Mandatory temp maintenance, tracking, and logs for food businesses.\n- BIS Standards: Specifies mechanical and structural specifications for equipment.\n- ISO 22000: Global standard for food safety management systems.\n- Export standards: EU Reg 852/2004 or US FDA rules for export distribution hubs. We ensure all systems are designed for full audit compliance."
    },
    {
      question: "Do we need special certifications for pharmaceutical cold storage?",
      answer: "Yes. CDSCO (India) and WHO guidelines mandate validated and auditable storage systems, precise temperature tolerances (often ±1-2°C), continuous digital tracking with alarms, redundant cooling systems, and backup power. Validation requires complete DQ/IQ/OQ/PQ documentation packs, which we provide."
    },
    {
      question: "What documentation does a cold room installation need?",
      answer: "A complete handover package includes:\n- Design layouts (mechanical, structural, electrical drawings)\n- Equipment datasheets and manufacturer warranties\n- Validation reports (temperature mapping, sensor calibration certificates)\n- Commissioning reports (startup log records)\n- Staff training manuals and operational SOPs\n- FSSAI or CDSCO compliance declarations"
    }
  ]
};

export const metrics = {
  years: 10,
  projectsCompleted: 220,
  installations: 300,
  activeCustomers: 150,
  capacityDelivered: "45,000+",
  onTimeRate: 94,
  retentionRate: 82,
  satisfactionScore: 4.8,
  uptimeAchievement: "99.8%",
  energyEfficiencyGain: "15-25%",
  averageRoiYears: "2 - 3 Years",
  emergencyResponseHours: "2 - 4 Hours"
};
