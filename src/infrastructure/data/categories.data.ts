import { ProductCategory } from '../../domain/entities/Product';
import { FAQItem } from './faq.data';

export interface CategoryLandingContent {
  id: ProductCategory;
  path: string;
  badge: string;
  h1: string;
  intro: string;
  highlights: string[];
  comparisonCaption: string;
  comparisonHeaders: string[];
  comparisonRows: string[][];
  faqs: FAQItem[];
  relatedBlogSlugs: string[];
}

export const categoryLandingData: Record<string, CategoryLandingContent> = {
  'hydraulic-pumps': {
    id: 'hydraulic-pumps',
    path: '/hydraulic-pumps',
    badge: 'OEM Axial, Radial, Gear & Vane Pumps',
    h1: 'INDUSTRIAL HYDRAULIC PUMPS SUPPLIER',
    intro:
      'Ambica Engineers & Lubricants Ltd supplies 100% genuine Bosch Rexroth, Polyhydron, Nachi Fujikoshi, Huade, Voith Turbo, and Veljan hydraulic pumps ex-stock from Noida and Ahmedabad. Engineered for continuous 315 to 400 bar industrial press lines, steel mills, injection molding, and heavy automation.',
    highlights: [
      'Bosch Rexroth A10VSO, A4VSO & A7VO Series',
      'Polyhydron 1R, 2R & 11RC 400-Bar Radial Piston Pumps',
      'Huade YCY14-1B, HD-A8V & HD-A2F Pumps',
      'Voith IPV/IPH Gear & Veljan T6/T7 Vane Pumps',
    ],
    comparisonCaption: 'Industrial Hydraulic Pump Selection Matrix by Pressure, Architecture & Application',
    comparisonHeaders: ['Pump Series', 'Architecture', 'Max Pressure', 'Key Industrial Application'],
    comparisonRows: [
      ['Bosch Rexroth A10VSO', 'Swashplate Axial Piston', '350 bar Peak', 'Load-sensing power packs & laminate presses'],
      ['Bosch Rexroth A4VSO', 'Heavy Axial Piston', '400 bar Peak', 'High-tonnage MDF presses & steel rolling mills'],
      ['Polyhydron 1R / 2R', 'Valve-Controlled Radial Piston', '400 bar Continuous', 'High-pressure press clamping & holding circuits'],
      ['Huade YCY14-1B', 'Pressure-Compensated Axial', '315 / 400 bar', 'Forging presses, metal forming & hydraulic power units'],
      ['Voith IPV / IPH', 'Low-Noise Internal Gear', '330 / 345 bar', 'Servo-driven VFD press packs (<65 dBA operation)'],
      ['Veljan T6C / T7B', 'Pin-Vane Cartridge Pump', '275 / 320 bar', 'Continuous factory automation & rapid cartridge rebuilds'],
    ],
    relatedBlogSlugs: [
      'hydraulic-axial-piston-pump-selection-guide',
      'rexroth-a10vso-vs-huade-hda10vso-pump-interchange-guide',
      'polyhydron-radial-piston-pump-maintenance-guide',
    ],
    faqs: [
      {
        question: 'Which hydraulic pumps are readily available in stock for immediate dispatch in India?',
        answer:
          'We maintain ready inventory in Delhi-NCR (Noida) and Ahmedabad for Bosch Rexroth A10VSO and A4VSO, Polyhydron 1R and 2R radial piston pumps, Huade YCY and HD-A2F/A8V units, Nachi PVS/PZS pumps, Voith IPV/IPH gear pumps, and Veljan T6/T7 vane pumps.',
      },
      {
        question: 'Do you help cross-reference obsolete Rexroth, Vickers, or Polyhydron pump codes?',
        answer:
          'Yes. Share your existing pump nameplate photo or model code on WhatsApp (+91 7600025020) and our fluid power engineers verify flange pilot diameters, spline shafts, and port configurations for a drop-in OEM replacement.',
      },
      {
        question: 'Are your hydraulic pumps supplied with manufacturer warranty and test reports?',
        answer:
          'Yes. Every hydraulic pump dispatched by Ambica Engineers includes authentic OEM serial traceability and pressure test bench verification.',
      },
    ],
  },
  'hydraulic-motors': {
    id: 'hydraulic-motors',
    path: '/hydraulic-motors',
    badge: 'High-Torque Bent-Axis & Plug-In Drives',
    h1: 'BENT-AXIS & PLUG-IN HYDRAULIC MOTORS',
    intro:
      'High-torque fixed and variable displacement bent-axis hydraulic motors from Bosch Rexroth (A6VM, A2FE) and Huade Hydraulic (HD-A2FM, HD-A2FE). Built for 450-bar peak pressures, extreme starting efficiency, and compact planetary gearbox integration.',
    highlights: [
      'Bosch Rexroth A6VM Variable Bent-Axis Motors',
      'Bosch Rexroth A2FE Recessed Flange Plug-In Motors',
      'Huade HD-A2FM Heavy Fixed Bent-Axis Drives',
      'Huade HD-A2FE Compact Cartridge Motors',
    ],
    comparisonCaption: 'Bent-Axis & Plug-In Hydraulic Motor Selection Specifications',
    comparisonHeaders: ['Motor Model', 'Displacement Type', 'Peak Pressure', 'Primary Drive Architecture'],
    comparisonRows: [
      ['Bosch Rexroth A6VM', 'Variable Bent-Axis', '450 bar Peak', 'Wide speed/torque ratio winch, crane & rotary drives'],
      ['Bosch Rexroth A2FE', 'Fixed Plug-In Cartridge', '450 bar Peak', 'Recessed mounting directly inside planetary gearboxes'],
      ['Huade HD-A2FM', 'Fixed Bent-Axis', '450 bar Peak', 'Open & closed loop high-torque conveyor & shredder drives'],
      ['Huade HD-A2FE', 'Fixed Plug-In Drive', '400 / 450 bar', 'Compact wood panel roller conveyors & mobile machinery'],
    ],
    relatedBlogSlugs: [
      'hydraulic-axial-piston-pump-selection-guide',
      'wood-panel-mdf-press-line-maintenance-checklist',
    ],
    faqs: [
      {
        question: 'What is the main advantage of bent-axis hydraulic motors over orbital motors?',
        answer:
          'Bent-axis axial piston motors support higher working pressures (up to 450 bar peak), deliver higher volumetric and mechanical starting efficiency (>92%), and operate reliably at higher continuous speeds without thermal runaway.',
      },
      {
        question: 'Can Huade HD-A2FM and HD-A2FE motors replace Bosch Rexroth A2FM/A2FE directly?',
        answer:
          'Yes. Huade HD-A2FM and HD-A2FE units share ISO/SAE mounting flanges, splined/keyed shafts, and port geometries compatible with German Rexroth Series 61 dimensions.',
      },
    ],
  },
  'hydraulic-valves': {
    id: 'hydraulic-valves',
    path: '/hydraulic-valves',
    badge: 'CETOP 03 / CETOP 05 Directional & Servo Control',
    h1: 'SOLENOID, MODULAR & PROPORTIONAL VALVES',
    intro:
      'Precision directional control solenoid valves, modular sandwich stack valves, and closed-loop OBE proportional servo valves from Nachi Fujikoshi, Polyhydron, and Bosch Rexroth. Engineered for 30+ million leak-free cycles on automated hydraulic press manifolds.',
    highlights: [
      'Nachi SS-G01 (CETOP 03 / NG6) Wet Solenoid Valves',
      'Nachi SA-G03 (CETOP 05 / NG10) High-Flow Valves',
      'Polyhydron CETOP Modular Check, Relief & Reducing Stacks',
      'Bosch Rexroth OBE Proportional & Servo Valves',
    ],
    comparisonCaption: 'CETOP Industrial Hydraulic Valve Sizing & Flow Capacities',
    comparisonHeaders: ['Valve Series', 'Mounting Standard', 'Max Flow / Pressure', 'Key Advantage'],
    comparisonRows: [
      ['Nachi SS-G01', 'CETOP 03 / NG6 / D03', '100 L/min @ 350 bar', 'Wet-armature coil; 30M+ cycle shock-free shifting'],
      ['Nachi SA-G03', 'CETOP 05 / NG10 / D05', '160 L/min @ 315 bar', 'Low pressure drop high-flow directional control'],
      ['Polyhydron MSV Stack', 'CETOP 03 & CETOP 05', '60 to 120 L/min @ 350 bar', 'Zero-leakage modular sandwich pressure & flow stacking'],
      ['Rexroth OBE Proportional', 'ISO 4401 NG6 / NG10', 'Up to 180 L/min @ 350 bar', 'Integrated 24V OBE electronics + LVDT spool feedback'],
    ],
    relatedBlogSlugs: [
      'directional-solenoid-valve-troubleshooting-spool-sticking-coil-burnout',
      'proportional-valves-vs-servo-valves-industrial-guide',
    ],
    faqs: [
      {
        question: 'Why do Nachi SS-G01 wet-pin solenoid valves last longer than dry valves?',
        answer:
          'Wet-armature solenoids submerge the core tube in hydraulic oil, eliminating dynamic push-pin rubber seals, dissipating coil heat directly into circulating oil, and cushioning switching impacts for 30+ million cycles.',
      },
      {
        question: 'What coil voltages are stocked for industrial directional solenoid valves?',
        answer:
          'Ambica Engineers stocks 24V DC, 110V AC, and 220V AC solenoid coils with DIN 43650 connectors across CETOP 03 (NG6) and CETOP 05 (NG10) footprints.',
      },
    ],
  },
  'cushion-pads': {
    id: 'cushion-pads',
    path: '/cushion-pads',
    badge: 'Short Cycle & Multi-Opening Press Technology',
    h1: 'EUROPEAN SILICONE & COPPER CUSHION PADS',
    intro:
      'High-conductivity European silicone elastomer and twilled bunched copper wire cushion pads manufactured specifically for short cycle laminate, MDF, particle board, and plywood hot presses. Buffers clamping pressure spikes up to 40 MPa and prevents melamine burning.',
    highlights: [
      'European Quality Silicone + 11/13/15 Copper Wires',
      'Thermal Conductivity > 180 W/m·K up to 280°C',
      '80,000 to 100,000+ Boards Operational Lifespan',
      'Custom Cut Sizing for 4x8, 6x9, 7x14 ft Hot Presses',
    ],
    comparisonCaption: 'Hot Press Buffer Comparison: European Silicone-Copper Pads vs Conventional Media',
    comparisonHeaders: ['Property', 'Ambica Silicone-Copper Pad', 'Brass Wire Mesh Pad', 'Kraft Cardboard / Textile Pad'],
    comparisonRows: [
      ['Operating Temperature', 'Continuous up to 280°C', 'Up to 200°C', 'Max 160°C (Chars rapidly)'],
      ['Service Life', '80,000 - 100,000+ boards', '25,000 - 40,000 boards', '5,000 - 10,000 boards'],
      ['Plate Protection', 'Extends SS press plate life by 300%', 'Risk of wire weave imprints', 'Uneven compression spots'],
      ['Heat Equalization', 'Instant uniform transfer (>180 W/m·K)', 'Moderate transfer', 'Insulates platen & slows cycle'],
    ],
    relatedBlogSlugs: [
      'silicon-copper-cushion-pads-hot-press-guide',
      'short-cycle-laminate-press-troubleshooting-melamine-cushion-pads',
      'wood-panel-mdf-press-line-maintenance-checklist',
    ],
    faqs: [
      {
        question: 'How do silicone-copper cushion pads stop melamine laminate burning and white haze?',
        answer:
          'Twisted multi-strand copper wires equalize platen heat instantaneously while high-elasticity silicone absorbs platen deflection up to 0.4 mm, eliminating both thermal hotspots (burning) and low-pressure cold spots (white resin haze).',
      },
      {
        question: 'Which press sizes are stocked for immediate dispatch across India?',
        answer:
          'We stock and custom-cut rolls for 8x4 ft (2800x1470 mm), 8x6 ft (2800x2300 mm), 9x4 ft (3200x1470 mm), and wide 7x14 ft European short cycle presses supplying Yamunanagar, Gandhidham, Morbi, Delhi-NCR, and South India.',
      },
    ],
  },
  'lubrication-systems': {
    id: 'lubrication-systems',
    path: '/lubrication-systems',
    badge: 'Anti-Wear Hydraulic Fluids & Kidney-Loop Trolleys',
    h1: 'HYDRAULIC OILS & MOBILE FILTRATION UNITS',
    intro:
      'High-viscosity-index Brenntag ISO VG 46 / VG 68 anti-wear hydraulic lubricants and Ambica CleanLube Pro offline mobile kidney-loop filtration carts engineered to protect 350-bar axial piston pumps and micron-tolerance servo valves.',
    highlights: [
      'Brenntag Hydrolube AW ISO VG 46 & VG 68 Oils',
      'Ambica CleanLube Pro Mobile Kidney-Loop Filtration Cart',
      'Dual-Stage 3-Micron Micro-Glass & Water Removal Elements',
      'Purifies Reservoir Oil to NAS Class 5 / ISO 4406 14/12/9',
    ],
    comparisonCaption: 'Industrial Hydraulic Fluid Cleanliness & Viscosity Standards',
    comparisonHeaders: ['System / Product', 'Viscosity / Cleanliness Spec', 'Thermal Stability', 'Recommended Circuit'],
    comparisonRows: [
      ['Brenntag Hydrolube VG 46', 'ISO VG 46 (VI > 105)', 'Continuous 40°C - 65°C', 'Indoor short-cycle presses & precision CNC servo power packs'],
      ['Brenntag Hydrolube VG 68', 'ISO VG 68 High Film Strength', 'Continuous 50°C - 80°C', 'Heavy multi-opening hot presses & tropical ambient factories'],
      ['CleanLube Pro Cart', '3-Micron Beta-200 Filtration', 'Online / Offline Loop', 'Side-stream oil polishing without halting factory production'],
    ],
    relatedBlogSlugs: [
      'hydraulic-axial-piston-pump-selection-guide',
      'wood-panel-mdf-press-line-maintenance-checklist',
    ],
    faqs: [
      {
        question: 'Can the Ambica CleanLube Pro mobile filtration unit run while our press stays in production?',
        answer:
          'Yes. Because it operates as an independent offline kidney-loop circuit from reservoir to reservoir, you can polish hydraulic oil down to ISO 4406 14/12/9 without stopping production cycles.',
      },
      {
        question: 'Should Indian hot press plants use ISO VG 46 or ISO VG 68 hydraulic oil?',
        answer:
          'Plants operating in high ambient heat (>40°C) or elevated press platen environments benefit from ISO VG 68 for superior film strength, while climate-controlled servo circuits typically specify ISO VG 46.',
      },
    ],
  },
};
