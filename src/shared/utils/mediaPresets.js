import { resolveApiMediaUrl } from '../../app/apiClient';
import galleryFleetImg from '../../assets/gallery-fleet.jpg';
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

const SERVICE_IMAGES_BY_SLUG = {
  'transportation-logistics': serviceTransportImg,
  'warehousing-distribution': serviceWarehouseImg,
  'travels-tourism': serviceTravelImg,
  'maintenance-facility': serviceMaintenanceImg,
  'import-export': serviceImportExportImg,
  'industrial-supplies': serviceIndustrialImg,
  procurement: serviceProcurementImg,
};

const TEAM_FALLBACKS = [teamRahulImg, teamPriyaImg, teamAmitImg, teamNehaImg];

const GALLERY_PRESETS = {
  'preset:fleet': galleryFleetImg,
  'preset:warehouse': serviceWarehouseImg,
  'preset:aviation': serviceTravelImg,
  'preset:maritime': serviceImportExportImg,
  'preset:operations-team': galleryTeamOpsImg,
  'preset:port-terminal': galleryPortTerminalImg,
};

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
  const url = item?.imageUrl || item?.src || '';
  if (GALLERY_PRESETS[url]) return GALLERY_PRESETS[url];
  if (url && url.trim()) return resolveApiMediaUrl(url);
  const presets = Object.values(GALLERY_PRESETS);
  return presets[index % presets.length];
}
