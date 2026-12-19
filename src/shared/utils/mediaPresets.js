import { resolveApiMediaUrl } from '../../app/apiClient';
import galleryColdchainImg from '../../assets/gallery-coldchain.jpg';
import galleryCorporateTravelImg from '../../assets/gallery-corporate-travel.jpg';
import galleryCustomsImg from '../../assets/gallery-customs.jpg';
import galleryFleetImg from '../../assets/gallery-fleet.jpg';
import galleryIndustrialHubImg from '../../assets/gallery-industrial-hub.jpg';
import galleryPortTerminalImg from '../../assets/gallery-port-terminal.jpg';
import galleryTeamOpsImg from '../../assets/gallery-team-ops.jpg';
import heroBannerImg from '../../assets/hero-banner.jpg';
import aboutVisualImg from '../../assets/hero.jpg';
import serviceImportExportImg from '../../assets/service-import-export.jpg';
import serviceIndustrialImg from '../../assets/service-industrial.jpg';
import serviceMaintenanceImg from '../../assets/service-maintenance.jpg';
import serviceProcurementImg from '../../assets/service-procurement.jpg';
import serviceTransportImg from '../../assets/service-transport.jpg';
import serviceTravelImg from '../../assets/service-travel.jpg';
import serviceWarehouseImg from '../../assets/service-warehouse.jpg';
import teamAmitImg from '../../assets/team-amit.jpg';
import teamNehaImg from '../../assets/team-neha.jpg';
import teamPriyaImg from '../../assets/team-priya.jpg';
import teamRahulImg from '../../assets/team-rahul.jpg';

export const HERO_FALLBACK_IMAGE = heroBannerImg;
export const ABOUT_FALLBACK_IMAGE = aboutVisualImg;

const SERVICE_MEDIA_KEY_BY_SLUG = {
  'transportation-logistics': 'service-transport',
  'warehousing-distribution': 'service-warehouse',
  'travels-tourism': 'service-travel',
  'maintenance-facility': 'service-maintenance',
  'import-export': 'service-import-export',
  'industrial-supplies': 'service-industrial',
  procurement: 'service-procurement',
};

const SERVICE_IMAGES_BY_SLUG = {
  'transportation-logistics': serviceTransportImg,
  'warehousing-distribution': serviceWarehouseImg,
  'travels-tourism': serviceTravelImg,
  'maintenance-facility': serviceMaintenanceImg,
  'import-export': serviceImportExportImg,
  'industrial-supplies': serviceIndustrialImg,
  procurement: serviceProcurementImg,
};

const TEAM_MEDIA_KEYS = ['team-rahul', 'team-priya', 'team-amit', 'team-neha'];
const TEAM_FALLBACKS = [teamRahulImg, teamPriyaImg, teamAmitImg, teamNehaImg];

const GALLERY_MEDIA_KEYS = {
  'preset:fleet': 'gallery-fleet',
  'preset:warehouse': 'service-warehouse',
  'preset:aviation': 'service-travel',
  'preset:maritime': 'service-import-export',
  'preset:operations-team': 'gallery-team-ops',
  'preset:port-terminal': 'gallery-port-terminal',
  'preset:customs': 'gallery-customs',
  'preset:coldchain': 'gallery-coldchain',
  'preset:corporate-travel': 'gallery-corporate-travel',
  'preset:industrial-hub': 'gallery-industrial-hub',
};

const GALLERY_PRESETS = {
  'preset:fleet': galleryFleetImg,
  'preset:warehouse': serviceWarehouseImg,
  'preset:aviation': serviceTravelImg,
  'preset:maritime': serviceImportExportImg,
  'preset:operations-team': galleryTeamOpsImg,
  'preset:port-terminal': galleryPortTerminalImg,
  'preset:customs': galleryCustomsImg,
  'preset:coldchain': galleryColdchainImg,
  'preset:corporate-travel': galleryCorporateTravelImg,
  'preset:industrial-hub': galleryIndustrialHubImg,
};

export function resolveServiceMediaKey(service, index = 0) {
  const bySlug = SERVICE_MEDIA_KEY_BY_SLUG[service?.slug];
  if (bySlug) return bySlug;
  const keys = Object.values(SERVICE_MEDIA_KEY_BY_SLUG);
  return keys[index % keys.length];
}

export function resolveTeamMediaKey(member, index = 0) {
  const name = (member?.name || '').toLowerCase();
  if (name.includes('rahul')) return 'team-rahul';
  if (name.includes('priya')) return 'team-priya';
  if (name.includes('amit')) return 'team-amit';
  if (name.includes('neha')) return 'team-neha';
  return TEAM_MEDIA_KEYS[index % TEAM_MEDIA_KEYS.length];
}

export function resolveGalleryMediaKey(item, index = 0) {
  if (item?.mediaKey) return item.mediaKey;
  const url = item?.imageUrl || item?.src || '';
  if (GALLERY_MEDIA_KEYS[url]) return GALLERY_MEDIA_KEYS[url];
  const keys = Object.values(GALLERY_MEDIA_KEYS);
  return keys[index % keys.length];
}

export function resolveHeroImage(url) {
  return url && url.trim() ? resolveApiMediaUrl(url) : HERO_FALLBACK_IMAGE;
}

export function resolveAboutImage(url) {
  return url && url.trim() ? resolveApiMediaUrl(url) : ABOUT_FALLBACK_IMAGE;
}

export function resolveServiceImage(service, index = 0) {
  if (service?.imageUrl && service.imageUrl.trim()) {
    return GALLERY_PRESETS[service.imageUrl] || resolveApiMediaUrl(service.imageUrl);
  }
  const bySlug = SERVICE_IMAGES_BY_SLUG[service?.slug];
  if (bySlug) return bySlug;
  const fallbacks = Object.values(SERVICE_IMAGES_BY_SLUG);
  return fallbacks[index % fallbacks.length];
}

export function resolveTeamPhoto(member, index = 0) {
  if (member?.photoUrl && member.photoUrl.trim()) {
    return resolveApiMediaUrl(member.photoUrl);
  }
  return TEAM_FALLBACKS[index % TEAM_FALLBACKS.length];
}

export function resolveGalleryImage(item, index = 0) {
  if (item?.mediaKey) return `/media/desktop/${item.mediaKey}.jpg`;
  const url = item?.imageUrl || item?.src || '';
  if (GALLERY_PRESETS[url]) return GALLERY_PRESETS[url];
  if (url && url.trim()) return resolveApiMediaUrl(url);
  const presets = Object.values(GALLERY_PRESETS);
  return presets[index % presets.length];
}
