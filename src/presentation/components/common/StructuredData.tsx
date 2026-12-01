import React from 'react';
import { companyData } from '../../../infrastructure/data/company.data';
import { Product } from '../../../domain/entities/Product';

const BASE_URL = 'https://www.ambicaengineers.in';

export const OrganizationSchema: React.FC = () => {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: companyData.legalName,
      alternateName: 'Ambica Engineers',
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/images/logo.png`,
      },
      image: `${BASE_URL}/images/og-image.jpg`,
      foundingDate: '1982',
      description:
        'Premier Indian industrial hydraulic components stockist and wood panel machinery spares supplier since 1982. Direct distributor for Bosch Rexroth, Polyhydron, Nachi, Huade, Voith, Veljan and European silicone-copper hot press cushion pads.',
      telephone: '+91-7600025020',
      email: companyData.contact.primaryEmail,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5th Floor, Plot No. A-143, Sovereign Corporate Tower, Sector 136',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201304',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: companyData.headquarters.coordinates?.lat ?? 28.5050948,
        longitude: companyData.headquarters.coordinates?.lng ?? 77.3991225,
      },
      hasMap: companyData.headquarters.googleMapsUrl,
      areaServed: ['IN', 'AE', 'SA', 'ID', 'MY', 'VN', 'NG', 'KE'],
      knowsAbout: [
        'Industrial Hydraulic Pumps',
        'Bosch Rexroth A10VSO A4VSO A7VO',
        'Polyhydron Radial Piston Pumps',
        'Nachi Solenoid Directional Valves',
        'Huade YCY Axial Piston Pumps',
        'European Silicone Copper Cushion Pads',
        'Short Cycle Hot Press Spares',
        'MDF & Particle Board Machinery',
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+91-7600025020',
          contactType: 'sales',
          email: companyData.contact.primaryEmail,
          areaServed: ['IN', 'Global'],
          availableLanguage: ['English', 'Hindi'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+91-7600025020',
          contactType: 'technical support',
          email: companyData.contact.primaryEmail,
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: `${BASE_URL}/`,
      name: 'Ambica Engineers & Lubricants Ltd',
      publisher: { '@id': `${BASE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${BASE_URL}/products?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export const BreadcrumbSchema: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const ProductSchema: React.FC<{ product: Product }> = ({ product }) => {
  const imageUrl = product.imageUrl.startsWith('http')
    ? product.imageUrl
    : product.imageUrl.toLowerCase().endsWith('.svg')
      ? `${BASE_URL}/images/og-image.jpg`
      : `${BASE_URL}${product.imageUrl}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${BASE_URL}/products/${product.slug}#product`,
    name: product.name,
    description: product.fullDescription || product.shortDescription,
    sku: product.id.toUpperCase(),
    mpn: product.series,
    model: product.series,
    category: product.category.replace(/-/g, ' '),
    image: imageUrl,
    url: `${BASE_URL}/products/${product.slug}`,
    brand: {
      '@type': 'Brand',
      name:
        product.brand === 'rexroth'
          ? 'Bosch Rexroth'
          : product.brand === 'ambica'
            ? 'Ambica Engineers'
            : product.brand.toUpperCase(),
    },
    additionalProperty: product.specifications.map((spec) => ({
      '@type': 'PropertyValue',
      name: spec.key,
      value: spec.unit ? `${spec.value} ${spec.unit}` : spec.value,
    })),
    offers: {
      '@type': 'Offer',
      url: `${BASE_URL}/products/${product.slug}`,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      priceCurrency: 'INR',
      seller: {
        '@type': 'Organization',
        name: companyData.legalName,
        url: BASE_URL,
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const ItemListSchema: React.FC<{
  title: string;
  description: string;
  path: string;
  products: Product[];
}> = ({ title, description, path, products }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: `${BASE_URL}${path}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${BASE_URL}/products/${p.slug}`,
        name: p.name,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
