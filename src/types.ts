export type AppStatus = 'Live' | 'Beta' | 'Coming Soon';

export interface AppData {
  id: string;
  name: string;
  iconUrl: string;
  version: string;
  updateDate: string;
  os: string;
  description: string;
  gallery: string[];
  changelog: string[];
  downloadUrl: string;
  hasNewUpdate: boolean;
  status: AppStatus;
}

export interface DeveloperSettings {
  linkHubUrl: string;
  profileImageUrl: string;
  supportUrl: string;
  globalAnnouncement: string;
  showAnnouncement: boolean;
}
