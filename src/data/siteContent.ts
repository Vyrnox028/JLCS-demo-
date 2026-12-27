export const BUSINESS_INFO = {
  name: 'Jay Laxmi Crane Service',
  shortName: 'Jay Laxmi Crane',
  addressLine: 'Zero Mile, LakhanjhariDamka Road',
  cityState: 'Purnea, Bihar',
  fullAddress: 'Zero Mile, LakhanjhariDamka Road, Purnea, Bihar',
  phoneDisplay: '+91 93349 13509',
  phoneHref: 'tel:+919334913509',
  whatsappDigits: '919334913509',
  mapsQuery: 'Zero Mile, LakhanjhariDamka Road, Purnea, Bihar',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  enquiryTopic: string;
  note: string;
}

export const SAMPLE_SERVICES: ServiceItem[] = [
  {
    id: 'crane-hire',
    number: '01',
    title: 'Crane hire – Sample',
    description:
      'Sample placeholder entry for general crane hire inquiries. Confirm exact crane type, suitability, and booking terms directly on call.',
    enquiryTopic: 'Crane hire (Sample)',
    note: 'Sample · Details & availability on call',
  },
  {
    id: 'loading-unloading',
    number: '02',
    title: 'Loading & unloading – Sample',
    description:
      'Sample placeholder entry for lifting assistance during site loading or unloading. Confirm load weight, dimensions, and site access beforehand.',
    enquiryTopic: 'Loading & unloading (Sample)',
    note: 'Sample · Confirm load specs directly',
  },
  {
    id: 'machinery-shifting',
    number: '03',
    title: 'Equipment shifting – Sample',
    description:
      'Sample placeholder entry for on-site shifting of heavy items or equipment. Final scope and scheduling are decided directly with the business.',
    enquiryTopic: 'Equipment shifting (Sample)',
    note: 'Sample · Scope confirmed on call',
  },
  {
    id: 'site-lifting',
    number: '04',
    title: 'Construction lifting – Sample',
    description:
      'Sample placeholder entry for structural or material lifting requests at work sites. Share site location and preferred date to enquire.',
    enquiryTopic: 'Construction lifting (Sample)',
    note: 'Sample · Placeholder listing',
  },
];

export interface CranePlaceholder {
  id: string;
  slotLabel: string;
  typePlaceholder: string;
  capacityPlaceholder: string;
  statusNote: string;
  silhouetteVariant: 'telescopic' | 'boom' | 'compact' | 'heavy';
}

export const CRANE_PLACEHOLDERS: CranePlaceholder[] = [
  {
    id: 'crane-slot-1',
    slotLabel: 'Crane 01 · Sample',
    typePlaceholder: 'Type — Sample (to be added)',
    capacityPlaceholder: 'Capacity — Sample (to be confirmed)',
    statusNote: 'Placeholder card · Contact to confirm actual fleet details',
    silhouetteVariant: 'telescopic',
  },
  {
    id: 'crane-slot-2',
    slotLabel: 'Crane 02 · Sample',
    typePlaceholder: 'Type — Sample (to be added)',
    capacityPlaceholder: 'Capacity — Sample (to be confirmed)',
    statusNote: 'Placeholder card · Contact to confirm actual fleet details',
    silhouetteVariant: 'boom',
  },
  {
    id: 'crane-slot-3',
    slotLabel: 'Crane 03 · Sample',
    typePlaceholder: 'Type — Sample (to be added)',
    capacityPlaceholder: 'Capacity — Sample (to be confirmed)',
    statusNote: 'Placeholder card · Contact to confirm actual fleet details',
    silhouetteVariant: 'compact',
  },
  {
    id: 'crane-slot-4',
    slotLabel: 'Crane 04 · Sample',
    typePlaceholder: 'Type — Sample (to be added)',
    capacityPlaceholder: 'Capacity — Sample (to be confirmed)',
    statusNote: 'Placeholder card · Contact to confirm actual fleet details',
    silhouetteVariant: 'heavy',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  label: string;
  aspect: 'wide' | 'standard';
}

export const HERO_PHOTO = {
  src: '/src/assets/images/hero_yellow_crane_1798370451857.jpg',
  alt: 'Sample yellow mobile crane at an outdoor construction site at dusk',
  label: 'Sample photo',
} as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-highway',
    src: '/src/assets/images/gallery_highway_lift_1798370453350.jpg',
    alt: 'Sample photograph of a yellow mobile crane lifting a concrete beam beside a highway construction site',
    title: 'Roadside Lifting',
    caption: 'Sample photo for demo layout only — replace with actual site photographs.',
    label: 'Sample',
    aspect: 'wide',
  },
  {
    id: 'photo-rigging',
    src: '/src/assets/images/gallery_site_rigging_1798370452286.jpg',
    alt: 'Sample close-up photograph of a yellow and charcoal steel crane hook block and wire ropes',
    title: 'Hook & Rigging Detail',
    caption: 'Sample photo for demo layout only — replace with actual equipment photographs.',
    label: 'Sample',
    aspect: 'standard',
  },
  {
    id: 'photo-steel',
    src: '/src/assets/images/gallery_steel_erection_1798370453954.jpg',
    alt: 'Sample photograph of a yellow crane boom lifting a steel beam inside an open warehouse frame',
    title: 'Steel Frame Work',
    caption: 'Sample photo for demo layout only — replace with actual site photographs.',
    label: 'Sample',
    aspect: 'standard',
  },
  {
    id: 'photo-yard',
    src: '/src/assets/images/gallery_yard_fleet_1798370453657.jpg',
    alt: 'Sample photograph of a yellow mobile crane parked inside a gravel equipment yard',
    title: 'Equipment Yard',
    caption: 'Sample photo for demo layout only — replace with actual yard photographs.',
    label: 'Sample',
    aspect: 'wide',
  },
];

export const SERVICE_AREA_NOTES = [
  {
    label: 'Primary Base',
    value: 'Zero Mile, LakhanjhariDamka Road, Purnea, Bihar',
  },
  {
    label: 'Nearby Coverage',
    value: 'Sample — Confirm town, village, or highway site distance on call',
  },
  {
    label: 'Operating Hours',
    value: 'Sample — Call directly to confirm timings and dispatch availability',
  },
] as const;

export const NAV_LINKS = [
  {label: 'Services', href: '#services'},
  {label: 'Cranes', href: '#cranes'},
  {label: 'Area', href: '#area'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Enquiry', href: '#enquiry'},
] as const;
