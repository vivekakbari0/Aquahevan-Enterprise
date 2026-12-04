import { masterpieceLogo } from './masterpiece.js';

const drive = 'https://drive.google.com';

export const catalogues = [
  {
    id: 'aquahevan',
    name: 'Aquahevan Enterprise',
    subtitle: 'Premium Bathroom Fittings & Plumbing Solutions',
    logo: '/assets/brand/aquahevan-logo-240.webp',
    cover: {
      src: '/images/catalogues/aquahevan-bathroom-fittings-catalogue-cover.webp',
      alt: 'Original Waterweg faucet catalogue cover with a chrome basin tap',
      width: 1080,
      height: 1010,
    },
    size: '33.03 MB',
    driveId: '16GlMUMxWo10zOZ8swLu0ov1Pgi9hUqYr',
  },
  {
    id: 'masterpiece',
    name: 'Masterpiece',
    subtitle: 'Premium Architectural Hardware & Bathroom Accessories',
    logo: masterpieceLogo,
    cover: {
      src: '/images/catalogues/masterpiece-architectural-hardware-catalogue-cover.webp',
      alt: 'Original Masterpiece Rare & Unique architectural hardware catalogue cover',
      width: 1080,
      height: 1528,
    },
    size: '18.02 MB',
    driveId: '16F40GzKoznJuW6w2uMjzXrfW6M5zjZEw',
  },
].map((catalogue) => ({
  ...catalogue,
  format: 'PDF',
  downloadUrl: `${drive}/uc?export=download&id=${catalogue.driveId}`,
  previewUrl: `${drive}/file/d/${catalogue.driveId}/view?usp=drivesdk`,
}));
