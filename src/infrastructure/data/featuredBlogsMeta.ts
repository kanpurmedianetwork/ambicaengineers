import { BlogPost } from '../../domain/entities/BlogPost';

export type BlogSummaryMeta = Omit<BlogPost, 'sections' | 'faqs'>;

export const featuredBlogsMeta: [BlogSummaryMeta, BlogSummaryMeta, BlogSummaryMeta] = [
  {
    id: 'blog-1',
    slug: 'hydraulic-axial-piston-pump-selection-guide',
    title: 'Hydraulic Axial Piston Pump Selection: Working Principles, Sizing & OEM Interchange',
    metaTitle: 'Axial Piston Pump Selection Guide | Ambica',
    metaDescription: 'Master hydraulic axial piston pump selection: swashplate mechanics, displacement calculations, Rexroth A10VSO vs Huade interchange, and sizing rules.',
    category: 'Hydraulics & Pumps',
    readTime: '7 min read',
    publishedAt: '2026-10-12',
    updatedAt: '2026-11-20',
    author: {
      name: 'Ambica Engineering Team',
      role: 'Fluid Power & Systems Engineering Team'
    },
    featuredImage: '/images/products/rexroth-a10vso.webp',
    imageAlt: 'Bosch Rexroth A10VSO Variable Displacement Axial Piston Pump for Industrial Hydraulic Presses',
    summary: 'A comprehensive technical engineering guide for plant heads and fluid power engineers evaluating variable displacement axial piston pumps. Covers swashplate mechanics, flow calculation formulas, control configurations (DFR1, DRG, ED), and direct interchangeability between Bosch Rexroth A10VSO / A4VSO and Huade equivalents.',
    keywords: [
      'hydraulic axial piston pump',
      'Rexroth A10VSO interchange',
      'variable displacement piston pump',
      'Huade A10VSO equivalent',
      'swashplate pump selection India',
      'industrial hydraulic press pumps'
    ],
    relatedProductSlugs: [
      'bosch-rexroth-a10vso-axial-piston-pump',
      'bosch-rexroth-a4vso-heavy-duty-pump',
      'huade-hd-a2f-fixed-displacement-pump',
      'huade-ycy-axial-piston-pump'
    ]
  },
  {
    id: 'blog-2',
    slug: 'silicon-copper-cushion-pads-hot-press-guide',
    title: 'Silicone & Copper Cushion Pads: Eliminating Melamine Burning & Platen Deformation',
    metaTitle: 'Silicon & Copper Cushion Pads Guide | Ambica',
    metaDescription: 'Technical guide to silicone-copper cushion pads for short cycle presses. Equalize platen pressure, prevent melamine burning, and extend press plate life.',
    category: 'Hot Press Technology',
    readTime: '6 min read',
    publishedAt: '2026-10-20',
    updatedAt: '2026-11-21',
    author: {
      name: 'Ambica Engineering Team',
      role: 'Press Technology & Cushion Pad Engineering Team'
    },
    featuredImage: '/images/products/cushion-pad-silicon-copper.webp',
    imageAlt: 'European Silicon and Copper Cushion Pad for Short Cycle Hot Press Laminate Manufacturing',
    summary: 'An engineering review on mitigating thermal inconsistency and platen deflection in short-cycle laminate and particle board presses. Explains how composite silicone-elastomer and twisted copper wire cushion pads equalize specific pressure, eliminate telegraphing, and prevent melamine resin over-curing.',
    keywords: [
      'silicon copper cushion pad',
      'short cycle press cushion pad',
      'laminate hot press buffer pad',
      'melamine burning prevention',
      'platen thermal equalization India',
      'press cushion pad distributor'
    ],
    relatedProductSlugs: [
      'cushion-pad-silicon-copper',
      'stainless-steel-textured-press-plates',
      'platen-thermal-insulation-boards',
      'multi-opening-hot-press-system'
    ]
  },
  {
    id: 'blog-3',
    slug: 'polyhydron-radial-piston-pump-maintenance-guide',
    title: 'Polyhydron Radial Piston Pumps: 400-Bar Pressure Maintenance & Servicing',
    metaTitle: 'Polyhydron Radial Piston Pump Guide | Ambica',
    metaDescription: 'In-depth technical review of Polyhydron 1R and 2R radial piston pumps for 400-bar industrial presses: valve control, maintenance, and troubleshooting.',
    category: 'Hydraulics & Pumps',
    readTime: '6 min read',
    publishedAt: '2026-10-28',
    updatedAt: '2026-11-22',
    author: {
      name: 'Ambica Engineering Team',
      role: 'Fluid Power & Systems Engineering Team'
    },
    featuredImage: '/images/products/polyhydron-1r-2r.webp',
    imageAlt: 'Polyhydron 1R and 2R Radial Piston High Pressure Pumps for Hydraulic Presses',
    summary: 'A deep-dive technical overview of valve-controlled radial piston pumps (Polyhydron 1R, 2R, 11RC series) operating up to 400 bar in heavy compression presses, plastic molding, and hydro-forming applications across Indian industries.',
    keywords: [
      'Polyhydron radial piston pump',
      'Polyhydron 1R 2R maintenance',
      '400 bar hydraulic pump India',
      'valve controlled radial pump',
      'Polyhydron pump stockist'
    ],
    relatedProductSlugs: [
      'polyhydron-1r-2r-radial-piston-pump',
      'modular-sandwich-valves-cetop',
      'proportional-servo-directional-valve'
    ]
  }
];
