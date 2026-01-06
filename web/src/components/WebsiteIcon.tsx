import { Icon } from '@iconify/react';
import { Globe } from 'lucide-react';

interface WebsiteIconProps {
  url?: string;
  domain?: string;
  size?: number;
  className?: string;
}

// Map domains to iconify icon names
const domainToIcon: Record<string, string> = {
  'google.com': 'logos:google-icon',
  'gmail.com': 'logos:google-gmail',
  'github.com': 'logos:github-icon',
  'gitlab.com': 'logos:gitlab',
  'twitter.com': 'logos:twitter',
  'x.com': 'logos:twitter',
  'facebook.com': 'logos:facebook',
  'instagram.com': 'skill-icons:instagram',
  'linkedin.com': 'logos:linkedin-icon',
  'reddit.com': 'logos:reddit-icon',
  'youtube.com': 'logos:youtube-icon',
  'netflix.com': 'logos:netflix-icon',
  'spotify.com': 'logos:spotify-icon',
  'apple.com': 'logos:apple',
  'microsoft.com': 'logos:microsoft-icon',
  'amazon.com': 'simple-icons:amazon',
  'dropbox.com': 'logos:dropbox',
  'slack.com': 'logos:slack-icon',
  'discord.com': 'logos:discord-icon',
  'notion.so': 'logos:notion-icon',
  'figma.com': 'logos:figma',
  'paypal.com': 'logos:paypal',
  'stripe.com': 'logos:stripe',
  'trello.com': 'logos:trello',
  'zoom.us': 'logos:zoom-icon',
  'vercel.com': 'logos:vercel-icon',
  'netlify.com': 'logos:netlify',
  'cloudflare.com': 'logos:cloudflare',
  'docker.com': 'logos:docker-icon',
  'stackoverflow.com': 'logos:stackoverflow-icon',
  'medium.com': 'logos:medium-icon',
  'dev.to': 'logos:devdotto',
  'twitch.tv': 'logos:twitch',
  'whatsapp.com': 'logos:whatsapp-icon',
  'telegram.org': 'logos:telegram',
  'protonmail.com': 'logos:protonmail',
  'bitwarden.com': 'simple-icons:bitwarden',
  '1password.com': 'simple-icons:1password',
};

function extractDomain(url: string): string {
  try {
    // Remove protocol and www
    let domain = url.replace(/^https?:\/\//, '').replace(/^www\./, '');
    // Get base domain (remove path)
    domain = domain.split('/')[0];
    // Get main domain (remove subdomains except for known ones)
    const parts = domain.split('.');
    if (parts.length > 2) {
      // Keep last 2 parts (domain.tld)
      domain = parts.slice(-2).join('.');
    }
    return domain.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

export default function WebsiteIcon({ url, domain, size = 32, className = '' }: WebsiteIconProps) {
  const targetDomain = domain || (url ? extractDomain(url) : '');
  const iconName = domainToIcon[targetDomain];

  // Color map for icons that need custom colors (especially simple-icons)
  const iconColors: Record<string, string> = {
    'simple-icons:amazon': '#FF9900',
    'simple-icons:bitwarden': '#175DDC',
    'simple-icons:1password': '#0094F5',
  };

  if (iconName) {
    const color = iconColors[iconName];
    return (
      <Icon
        icon={iconName}
        width={size}
        height={size}
        className={`rounded-md ${className}`}
        style={color ? { color } : undefined}
      />
    );
  }

  // Fallback to Globe for unknown domains
  return (
    <Globe size={size} strokeWidth={2} className={`text-gray-400 ${className}`} />
  );
}
