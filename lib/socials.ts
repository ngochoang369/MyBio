export type SocialId = 'tiktok' | 'youtube' | 'discord';

export interface SocialLink {
  id: SocialId;
  name: string;
  url: string;
  handle: string;
  gradient: string;
  quick?: boolean; // hiện ở thanh icon nhanh phía trên
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@regish.dev', handle: '@devregish', gradient: 'linear-gradient(135deg, #111111, #2E2E32)', quick: true },
  { id: 'youtube', name: 'YouTube', url: 'https://youtube.com/@devregish', handle: '@devregish', gradient: 'linear-gradient(135deg, #FF0000, #FF4D4D)', quick: true },
  { id: 'discord', name: 'Discord', url: 'https://discord.gg/hR6nAkBKyt', handle: 'RegisH Studio', gradient: 'linear-gradient(135deg, #007aff 0%, #2D40F8 100%)' },
];

export const SOCIAL_BY_ID = Object.fromEntries(SOCIAL_LINKS.map((s) => [s.id, s])) as Record<SocialId, SocialLink>;
