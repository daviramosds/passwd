import { useState, useEffect } from 'react';
import {
  Search, Plus, Star, Lock,
  LogOut, ChevronRight, Copy, Eye,
  EyeOff, LayoutGrid,
  CreditCard, FileText, ShieldCheck,
  ExternalLink, Loader2, MoreHorizontal, ChevronDown, Check, Globe, Mail, Settings, Trash2, X
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import * as OTPAuth from 'otpauth';
import { useAuth } from '../context/AuthContext';

import CreateItemModal from './CreateItemModal';
import CreateVaultTagModal from './CreateVaultTagModal';
import WebsiteIcon from './WebsiteIcon';

interface Vault {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface Tag {
  id: string;
  name: string;
  color: string;
}

interface PasswordItem {
  id: string;
  title: string;
  username?: string;
  password?: string;
  url?: string;
  uris?: Array<{ uri: string; match: string }>;
  category: string;
  favorite: boolean;
  notes?: string;
  totp?: string;
  createdAt?: string;
  updatedAt?: string;
  vaultId: string;
  tags?: string[];
}

// Mock Vaults
const MOCK_VAULTS: Vault[] = [
  { id: 'personal', name: 'Personal', icon: '🏠', color: '#007aff' },
  { id: 'work', name: 'Work', icon: '💼', color: '#34c759' },
  { id: 'family', name: 'Family', icon: '👨‍👩‍👧‍👦', color: '#ff9500' },
];

// Mock Tags
const MOCK_TAGS: Tag[] = [
  { id: 'social', name: 'Social', color: '#007aff' },
  { id: 'finance', name: 'Finance', color: '#34c759' },
  { id: 'shopping', name: 'Shopping', color: '#ff9500' },
  { id: 'entertainment', name: 'Entertainment', color: '#af52de' },
  { id: 'development', name: 'Development', color: '#5856d6' },
  { id: 'important', name: 'Important', color: '#ff3b30' },
];

const CATEGORIES = [
  { id: 'all', label: 'All Items', icon: LayoutGrid },
  { id: 'favorites', label: 'Favorites', icon: Star },
  { id: 'watchtower', label: 'Watchtower', icon: ShieldCheck },
];

const ITEM_TYPES = [
  { id: 'login', label: 'Logins', icon: Lock },
  { id: 'card', label: 'Credit Cards', icon: CreditCard },
  { id: 'identity', label: 'Identities', icon: FileText },
  { id: 'note', label: 'Secure Notes', icon: FileText },
];

function TOTPDisplay({ secret }: { secret: string }) {
  const [code, setCode] = useState('000 000');
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!secret) return;

    const cleanSecret = secret.replace(/\s/g, '');

    let totp: OTPAuth.TOTP;
    try {
      totp = new OTPAuth.TOTP({
        algorithm: 'SHA1',
        digits: 6,
        period: 30,
        secret: OTPAuth.Secret.fromBase32(cleanSecret),
      });
    } catch (e) {
      console.error('Invalid TOTP secret', e);
      setCode('Invalid Secret');
      return;
    }

    const update = () => {
      const token = totp.generate();
      setCode(`${token.slice(0, 3)} ${token.slice(3)}`);

      const seconds = new Date().getSeconds();
      const currentProgress = ((seconds % 30) / 30) * 100;
      setProgress(currentProgress);
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [secret]);

  const copyCode = () => {
    navigator.clipboard.writeText(code.replace(' ', ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button onClick={copyCode} className="group w-full flex items-center justify-between p-3 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
      <div className="flex flex-col items-start">
        <span className="text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1 uppercase tracking-wide">One-Time Password</span>
        <span className="text-[22px] font-mono font-semibold text-gray-700 dark:text-gray-200 tracking-[0.12em] tabular-nums">{code}</span>
      </div>
      <div className="relative w-9 h-9 flex items-center justify-center">
        {copied ? (
          <div className="absolute inset-0 flex items-center justify-center bg-green-500 rounded-full">
            <Check size={16} className="text-white" />
          </div>
        ) : (
          <>
            <svg className="w-full h-full -rotate-90">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#e5e7eb" strokeWidth="2.5" />
              <circle
                cx="18" cy="18" r="14" fill="none"
                stroke={progress > 80 ? '#ef4444' : '#007aff'}
                strokeWidth="2.5"
                strokeDasharray="87.96"
                strokeDashoffset={87.96 - (progress / 100) * 87.96}
                className="transition-all duration-1000 ease-linear"
                strokeLinecap="round"
              />
            </svg>
            <Copy size={14} className="absolute text-gray-400 group-hover:text-gray-600" />
          </>
        )}
      </div>
    </button>
  );
}

export default function Dashboard() {
  // Mock data for development without API
  const MOCK_ITEMS: PasswordItem[] = [
    {
      id: '1',
      title: 'Google',
      username: 'demo@gmail.com',
      password: 'SecurePass123!',
      url: 'https://accounts.google.com',
      uris: [{ uri: 'https://accounts.google.com', match: 'default' }],
      category: 'login',
      favorite: true,
      notes: 'My main Google account',
      totp: 'JBSWY3DPEHPK3PXP',
      createdAt: '2026-01-01T10:00:00Z',
      updatedAt: '2026-01-05T15:30:00Z',
      vaultId: 'personal',
      tags: ['social', 'important']
    },
    {
      id: '2',
      title: 'GitHub',
      username: 'demo-user',
      password: 'GitH8b#Secure2026',
      url: 'https://github.com',
      uris: [{ uri: 'https://github.com', match: 'base-domain' }],
      category: 'login',
      favorite: true,
      notes: 'Developer account',
      createdAt: '2026-01-02T08:00:00Z',
      updatedAt: '2026-01-04T12:00:00Z',
      vaultId: 'work',
      tags: ['development', 'important']
    },
    {
      id: '3',
      title: 'Netflix',
      username: 'demo@example.com',
      password: 'Netfl1x@Home!',
      url: 'https://netflix.com',
      uris: [{ uri: 'https://netflix.com', match: 'default' }],
      category: 'login',
      favorite: false,
      createdAt: '2025-12-15T18:00:00Z',
      updatedAt: '2026-01-03T20:00:00Z',
      vaultId: 'family',
      tags: ['entertainment']
    },
    {
      id: '4',
      title: 'Amazon',
      username: 'shopper@email.com',
      password: 'Amaz0n$hopping',
      url: 'https://amazon.com',
      uris: [
        { uri: 'https://amazon.com', match: 'base-domain' },
        { uri: 'https://aws.amazon.com', match: 'host' }
      ],
      category: 'login',
      favorite: false,
      notes: 'Prime membership active',
      createdAt: '2025-11-20T14:00:00Z',
      updatedAt: '2026-01-02T09:00:00Z',
      vaultId: 'personal',
      tags: ['shopping', 'finance']
    },
    {
      id: '5',
      title: 'Spotify',
      username: 'music.lover@email.com',
      password: 'Sp0t1fy#Music',
      url: 'https://spotify.com',
      uris: [{ uri: 'https://spotify.com', match: 'default' }],
      category: 'login',
      favorite: true,
      createdAt: '2025-10-10T11:00:00Z',
      updatedAt: '2025-12-25T16:00:00Z',
      vaultId: 'personal',
      tags: ['entertainment']
    }
  ];

  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [selectedItem, setSelectedItem] = useState<PasswordItem | null>(MOCK_ITEMS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const loading = false;
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<PasswordItem | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedVault, setSelectedVault] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showVaults, setShowVaults] = useState(true);
  const [showTags, setShowTags] = useState(true);
  const [showCategories, setShowCategories] = useState(true);

  // Editable vaults and tags
  const [vaults, setVaults] = useState<Vault[]>(MOCK_VAULTS);
  const [tags, setTags] = useState<Tag[]>(MOCK_TAGS);

  // Single modal state - only one modal can be open at a time
  const [activeModal, setActiveModal] = useState<'vault' | 'tag' | null>(null);

  const handleCreateVault = (vault: Vault) => {
    setVaults([...vaults, vault]);
    setActiveModal(null);
  };

  const handleCreateTag = (tag: Tag) => {
    setTags([...tags, tag]);
    setActiveModal(null);
  };

  const deleteVault = (vaultId: string) => {
    setVaults(vaults.filter(v => v.id !== vaultId));
    if (selectedVault === vaultId) {
      setSelectedVault('all');
    }
  };

  const deleteTag = (tagId: string) => {
    setTags(tags.filter(t => t.id !== tagId));
    setSelectedTags(selectedTags.filter(t => t !== tagId));
  };

  // Filter items by vault and tags
  const filteredItems = MOCK_ITEMS.filter(item => {
    // Filter by vault
    if (selectedVault !== 'all' && item.vaultId !== selectedVault) {
      return false;
    }

    // Filter by tags
    if (selectedTags.length > 0 && !selectedTags.some(tag => item.tags?.includes(tag))) {
      return false;
    }

    // Filter by search
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.username && item.username.toLowerCase().includes(searchQuery.toLowerCase()));

    // Filter by category
    if (activeCategory === 'favorites') {
      return matchesSearch && item.favorite;
    }
    return matchesSearch;
  });

  const handleItemCreated = () => {
    // In mock mode, just log
    console.log('Item created/updated (mock mode)');
    setEditItem(null);
  };

  const handleEditItem = () => {
    if (selectedItem) {
      setEditItem(selectedItem);
      setIsCreateModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsCreateModalOpen(false);
    setEditItem(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  const toggleTag = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(t => t !== tagId)
        : [...prev, tagId]
    );
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // RENDER - COMPACT 1PASSWORD LAYOUT
  return (
    <div className="flex h-screen w-full bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-gray-100 font-sans overflow-hidden text-[13px]">
      <CreateItemModal
        isOpen={isCreateModalOpen}
        onClose={handleCloseModal}
        onItemCreated={handleItemCreated}
        editItem={editItem}
      />

      <CreateVaultTagModal
        isOpen={activeModal === 'vault'}
        onClose={() => setActiveModal(null)}
        type="vault"
        onCreateVault={handleCreateVault}
      />

      <CreateVaultTagModal
        isOpen={activeModal === 'tag'}
        onClose={() => setActiveModal(null)}
        type="tag"
        onCreateTag={handleCreateTag}
      />

      {/* SIDEBAR - Compact */}
      <div className="w-[240px] bg-white dark:bg-gray-800/80 backdrop-blur-2xl border-r border-gray-200/60 dark:border-gray-700/60 flex flex-col flex-shrink-0 z-20 shadow-sm">

        {/* Logo/Brand */}
        <div className="h-12 flex items-center px-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#007aff] to-[#5856d6] shadow-md flex items-center justify-center">
              <Lock size={16} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[15px] font-semibold tracking-tight">Passwd</span>
          </div>
        </div>


        {/* User Profile */}
        <div className="px-3 py-3 border-b border-gray-100 dark:border-gray-700 relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200 group"
          >
            <div className="w-7 h-7 rounded-full bg-[#007aff] flex items-center justify-center shadow-sm flex-shrink-0">
              <span className="text-white text-[11px] font-semibold">
                {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </span>
            </div>
            <div className="flex flex-col items-start min-w-0 flex-1">
              <span className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 leading-tight truncate w-full text-left">{user?.name}</span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400 text-left">Personal</span>
            </div>
            <ChevronDown size={12} className={`text-gray-400 group-hover:text-gray-600 transition-all flex-shrink-0 ${showUserMenu ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {showUserMenu && (
            <div className="absolute top-full left-3 right-3 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50 py-1 animate-[slideUp_0.2s_ease-out]">
              <button
                onClick={() => {
                  setShowUserMenu(false);
                  navigate('/settings');
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <Settings size={16} strokeWidth={2} />
                <span>Settings</span>
              </button>
              <div className="h-px bg-gray-100 dark:bg-gray-700 my-1" />
              <button
                onClick={() => {
                  setShowUserMenu(false);
                  handleLogout();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-[13px] font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <LogOut size={16} strokeWidth={2} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-all duration-200 ${activeCategory === cat.id
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
            >
              <cat.icon size={16} strokeWidth={2} className={activeCategory === cat.id ? 'text-[#007aff]' : 'text-gray-400 dark:text-gray-500'} />
              <span className="flex-1 text-left">{cat.label}</span>
              {activeCategory === cat.id && filteredItems.length > 0 && (
                <span className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-[10px] font-semibold rounded-full tabular-nums">{filteredItems.length}</span>
              )}
            </button>
          ))}

          <div className="h-px bg-gray-200 dark:bg-gray-600 my-3" />

          {/* Vaults Section */}
          <div className="flex items-center gap-1.5 px-2 py-1.5 mt-2">
            <button
              onClick={() => setShowVaults(!showVaults)}
              className="flex items-center gap-1.5 group flex-1"
            >
              <ChevronRight
                size={12}
                className={`text-gray-400 dark:text-gray-500 transition-transform duration-300 ease-out ${showVaults ? 'rotate-90' : ''}`}
              />
              <h3 className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">Vaults</h3>
            </button>
            <button
              onClick={() => setActiveModal('vault')}
              className="p-1 text-gray-400 hover:text-[#007aff] hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-md transition-colors"
              title="Add vault"
            >
              <Plus size={12} strokeWidth={2.5} />
            </button>
          </div>

          <div
            className={`grid transition-all duration-300 ease-out ${showVaults ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
          >
            <div className="overflow-hidden">
              <button
                onClick={() => setSelectedVault('all')}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-all duration-200 ${selectedVault === 'all'
                  ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-100'
                  }`}
              >
                <span className="text-[14px]">📁</span>
                <span className="flex-1 text-left">All Vaults</span>
                <span className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-[10px] font-semibold rounded-full tabular-nums">{MOCK_ITEMS.length}</span>
              </button>
              {vaults.map(vault => (
                <div
                  key={vault.id}
                  className="group relative"
                >
                  <button
                    onClick={() => setSelectedVault(vault.id)}
                    className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-all duration-200 ${selectedVault === vault.id
                      ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-100'
                      }`}
                  >
                    <span className="text-[14px]">{vault.icon}</span>
                    <span className="flex-1 text-left">{vault.name}</span>
                    <span className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-[10px] font-semibold rounded-full tabular-nums group-hover:hidden">
                      {MOCK_ITEMS.filter(i => i.vaultId === vault.id).length}
                    </span>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteVault(vault.id); }}
                      className="hidden group-hover:flex p-1 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                      title="Delete vault"
                    >
                      <Trash2 size={12} />
                    </button>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Tags Section */}
          <div className="flex items-center gap-1.5 px-2 py-1.5 mt-2">
            <button
              onClick={() => setShowTags(!showTags)}
              className="flex items-center gap-1.5 group flex-1"
            >
              <ChevronRight
                size={12}
                className={`text-gray-400 dark:text-gray-500 transition-transform duration-300 ease-out ${showTags ? 'rotate-90' : ''}`}
              />
              <h3 className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">Tags</h3>
            </button>
            <button
              onClick={() => setActiveModal('tag')}
              className="p-1 text-gray-400 hover:text-[#007aff] hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-md transition-colors"
              title="Add tag"
            >
              <Plus size={12} strokeWidth={2.5} />
            </button>
          </div>

          <div
            className={`grid transition-all duration-300 ease-out ${showTags ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
          >
            <div className="overflow-hidden">
              <div className="flex flex-wrap gap-1.5 px-2 py-1">
                {tags.map(tag => (
                  <div key={tag.id} className="relative group">
                    <button
                      onClick={() => toggleTag(tag.id)}
                      className={`px-2 py-1 pr-6 rounded-md text-[11px] font-medium transition-all duration-200 ${selectedTags.includes(tag.id)
                        ? 'text-white shadow-sm'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                      style={selectedTags.includes(tag.id) ? { backgroundColor: tag.color } : {}}
                    >
                      {tag.name}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteTag(tag.id); }}
                      className="absolute right-1 top-1/2 -translate-y-1/2 p-0.5 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity"
                      title="Delete tag"
                    >
                      <X size={10} strokeWidth={2.5} />
                    </button>
                  </div>
                ))}
              </div>
              {selectedTags.length > 0 && (
                <button
                  onClick={() => setSelectedTags([])}
                  className="mx-2 mt-1 mb-1 px-2 py-1 text-[11px] font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Categories Section */}
          <button
            onClick={() => setShowCategories(!showCategories)}
            className="w-full px-2 py-1.5 mt-2 flex items-center gap-1.5 group hover:bg-gray-50 dark:hover:bg-gray-700/30 rounded-md transition-colors"
          >
            <ChevronRight
              size={12}
              className={`text-gray-400 dark:text-gray-500 transition-transform duration-300 ease-out ${showCategories ? 'rotate-90' : ''}`}
            />
            <h3 className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">Categories</h3>
          </button>
          <div
            className={`grid transition-all duration-300 ease-out ${showCategories ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
          >
            <div className="overflow-hidden">
              {ITEM_TYPES.map(type => (
                <button
                  key={type.id}
                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-100 transition-all duration-200"
                >
                  <type.icon size={16} strokeWidth={2} className="text-gray-400 dark:text-gray-500" />
                  <span className="flex-1 text-left">{type.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>


      </div>

      {/* ITEM LIST - Compact */}
      <div className="w-[300px] bg-white dark:bg-[#2a2a2a] border-r border-gray-200/60 dark:border-gray-700/60 flex flex-col flex-shrink-0 z-10 shadow-sm">
        {/* Search Header */}
        <div className="px-3 py-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
          <div className="relative group">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#007aff] transition-colors pointer-events-none" size={14} strokeWidth={2} />
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-8 pl-8 pr-9 rounded-md bg-gray-50 dark:bg-[#333333] text-[13px] text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:bg-white dark:focus:bg-[#3a3a3a] focus:ring-2 focus:ring-[#007aff]/20 border border-gray-200 dark:border-gray-600 focus:border-[#007aff] transition-all font-normal"
            />
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="absolute right-0.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-white bg-[#007aff] hover:bg-[#0051d5] rounded-md transition-all shadow-sm active:scale-95"
            >
              <Plus size={14} strokeWidth={2.5} />
            </button>
          </div>

          {filteredItems.length > 0 && (
            <div className="mt-2 text-[11px] text-gray-500 font-medium px-1">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
            </div>
          )}
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center pt-20"><Loader2 className="animate-spin text-gray-300" size={28} strokeWidth={2} /></div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center pt-20 px-6">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                <Search size={20} className="text-gray-300" strokeWidth={2} />
              </div>
              <p className="text-[13px] font-medium text-gray-400">No items found</p>
              <p className="text-[11px] text-gray-400 mt-0.5">Try a different search term</p>
            </div>
          ) : (
            <div>
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedItem(item);
                    setShowPassword(false);
                  }}
                  className={`w-full px-4 py-2.5 flex items-start gap-3 cursor-pointer transition-all duration-200 border-b border-gray-50 dark:border-gray-700 relative group text-left ${selectedItem?.id === item.id ? 'bg-blue-50/50 dark:bg-blue-900/20' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                    }`}
                >
                  {selectedItem?.id === item.id && (
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#007aff] rounded-r-full" />
                  )}

                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden">
                    <WebsiteIcon url={item.url || item.uris?.[0]?.uri} size={20} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <h4 className={`text-[13px] font-semibold leading-tight truncate ${selectedItem?.id === item.id ? 'text-[#007aff]' : 'text-gray-900 dark:text-gray-100'
                        }`}>{item.title}</h4>
                      {item.favorite && <Star size={11} className="fill-orange-400 text-orange-400 flex-shrink-0" />}
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">{item.username || 'No username'}</p>
                    {item.url && (
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate mt-0.5 flex items-center gap-1">
                        <Globe size={9} />
                        {item.url.replace(/^https?:\/\//, '').replace(/^www\./, '')}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                      {item.updatedAt ? new Date(item.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DETAIL VIEW - Compact 1Password Style */}
      <div className="flex-1 bg-gray-50 dark:bg-[#1a1a1a] flex flex-col relative overflow-hidden">
        {selectedItem ? (
          <>
            {/* Detail Toolbar */}
            <div className="h-12 px-6 flex items-center justify-between flex-shrink-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-700">
              <div className="text-[11px] font-medium text-gray-400 dark:text-gray-500 flex items-center gap-1.5">
                <span className="text-gray-900 dark:text-gray-100">
                  {MOCK_VAULTS.find(v => v.id === selectedItem.vaultId)?.icon}{' '}
                  {MOCK_VAULTS.find(v => v.id === selectedItem.vaultId)?.name || 'Personal'}
                </span>
                <ChevronRight size={10} />
                <span>{selectedItem.category}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {selectedItem.url && (
                  <a
                    href={selectedItem.url.startsWith('http') ? selectedItem.url : `https://${selectedItem.url}`}
                    target="_blank"
                    rel="noreferrer"
                    className="h-7 px-3 rounded-md bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-[12px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500 shadow-sm transition-all active:scale-95 flex items-center gap-1.5"
                  >
                    <ExternalLink size={12} strokeWidth={2} />
                    Open
                  </a>
                )}
                <button
                  onClick={handleEditItem}
                  className="h-7 px-3 rounded-md bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-[12px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500 shadow-sm transition-all active:scale-95"
                >
                  Edit
                </button>
                <button className="w-7 h-7 rounded-md bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500 shadow-sm transition-all active:scale-95">
                  <MoreHorizontal size={14} strokeWidth={2} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="max-w-[700px] mx-auto space-y-5 animate-[slideUp_0.4s_ease-out]">

                {/* Header Section */}
                <div className="bg-white dark:bg-gray-800 rounded-xl card-shadow p-5 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow-sm flex items-center justify-center overflow-hidden">
                    <WebsiteIcon url={selectedItem.url || selectedItem.uris?.[0]?.uri} size={36} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h1 className="text-[22px] font-bold text-gray-900 dark:text-gray-100 tracking-tight leading-tight mb-0.5 truncate">{selectedItem.title}</h1>
                    {selectedItem.username && (
                      <p className="text-[13px] text-gray-500 dark:text-gray-400 font-normal truncate">{selectedItem.username}</p>
                    )}
                    {selectedItem.url && (
                      <a
                        href={selectedItem.url.startsWith('http') ? selectedItem.url : `https://${selectedItem.url}`}
                        target="_blank"
                        className="text-[12px] text-[#007aff] hover:underline flex items-center gap-1 mt-0.5"
                      >
                        <Globe size={11} />
                        {selectedItem.url.replace(/^https?:\/\//, '').replace(/^www\./, '')}
                      </a>
                    )}
                  </div>
                  {selectedItem.favorite && (
                    <Star size={18} className="fill-orange-400 text-orange-400 flex-shrink-0" />
                  )}
                </div>

                {/* Tags Section */}
                {selectedItem.tags && selectedItem.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {selectedItem.tags.map(tagId => {
                      const tag = MOCK_TAGS.find(t => t.id === tagId);
                      if (!tag) return null;
                      return (
                        <span
                          key={tag.id}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium text-white"
                          style={{ backgroundColor: tag.color }}
                        >
                          {tag.name}
                        </span>
                      );
                    })}
                  </div>
                )}

                {/* Credentials Section */}
                {(selectedItem.username || selectedItem.password) && (
                  <section>
                    <h3 className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold mb-2 px-1">Credentials</h3>
                    <div className="bg-white dark:bg-gray-800 rounded-xl card-shadow overflow-hidden divide-y divide-gray-100 dark:divide-gray-700">
                      {selectedItem.username && (
                        <div className="flex items-center justify-between p-3 group hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                          <div className="flex items-center gap-2.5 flex-1 min-w-0">
                            <Mail size={16} className="text-gray-400 flex-shrink-0" strokeWidth={2} />
                            <div className="flex-1 min-w-0">
                              <div className="text-[11px] text-gray-500 dark:text-gray-400 mb-0.5">Username</div>
                              <div className="text-[13px] text-gray-900 dark:text-gray-100 font-medium truncate">{selectedItem.username}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => copyToClipboard(selectedItem.username!, 'username')}
                            className="ml-3 p-1.5 rounded-md text-gray-400 hover:text-[#007aff] hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all opacity-0 group-hover:opacity-100"
                          >
                            {copiedField === 'username' ? <Check size={14} className="text-green-600" /> : <Copy size={14} strokeWidth={2} />}
                          </button>
                        </div>
                      )}
                      {selectedItem.password && (
                        <div className="flex items-center justify-between p-3 group hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                          <div className="flex items-center gap-2.5 flex-1 min-w-0">
                            <Lock size={16} className="text-gray-400 flex-shrink-0" strokeWidth={2} />
                            <div className="flex-1 min-w-0">
                              <div className="text-[11px] text-gray-500 dark:text-gray-400 mb-0.5">Password</div>
                              <div className="text-[16px] text-gray-900 dark:text-gray-100 font-mono tracking-wider tabular-nums">
                                {showPassword ? selectedItem.password : '••••••••••••'}
                              </div>
                              {!showPassword && (
                                <div className="flex items-center gap-1.5 mt-0.5">
                                  <div className="flex gap-0.5">
                                    <div className="w-1 h-1 rounded-full bg-green-500"></div>
                                    <div className="w-1 h-1 rounded-full bg-green-500"></div>
                                    <div className="w-1 h-1 rounded-full bg-green-500"></div>
                                    <div className="w-1 h-1 rounded-full bg-green-500"></div>
                                  </div>
                                  <span className="text-[11px] text-green-600 font-medium">Excellent</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 ml-3 opacity-0 group-hover:opacity-100 transition-all">
                            <button
                              onClick={() => setShowPassword(!showPassword)}
                              className="p-1.5 rounded-md text-gray-400 hover:text-[#007aff] hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all"
                            >
                              {showPassword ? <EyeOff size={14} strokeWidth={2} /> : <Eye size={14} strokeWidth={2} />}
                            </button>
                            <button
                              onClick={() => copyToClipboard(selectedItem.password!, 'password')}
                              className="p-1.5 rounded-md text-gray-400 hover:text-[#007aff] hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all"
                            >
                              {copiedField === 'password' ? <Check size={14} className="text-green-600" /> : <Copy size={14} strokeWidth={2} />}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {/* TOTP Section */}
                {selectedItem.totp && (
                  <section>
                    <h3 className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold mb-2 px-1">Two-Factor Authentication</h3>
                    <div className="bg-white dark:bg-gray-800 rounded-xl card-shadow overflow-hidden">
                      <TOTPDisplay secret={selectedItem.totp} />
                    </div>
                  </section>
                )}

                {/* Websites Section */}
                {(selectedItem.uris && selectedItem.uris.length > 0) && (
                  <section>
                    <h3 className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold mb-2 px-1">Websites</h3>
                    <div className="bg-white dark:bg-gray-800 rounded-xl card-shadow overflow-hidden divide-y divide-gray-100 dark:divide-gray-700">
                      {selectedItem.uris.map((uriEntry, index) => (
                        <div key={index} className="flex items-center justify-between p-3 group hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                          <div className="flex items-center gap-2.5 flex-1 min-w-0">
                            <Globe size={16} className="text-gray-400 flex-shrink-0" strokeWidth={2} />
                            <div className="flex-1 min-w-0">
                              <a
                                href={uriEntry.uri.startsWith('http') ? uriEntry.uri : `https://${uriEntry.uri}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[13px] text-[#007aff] hover:underline font-medium truncate block"
                              >
                                {uriEntry.uri.replace(/^https?:\/\//, '').replace(/^www\./, '')}
                              </a>
                              <div className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 capitalize">{uriEntry.match.replace('-', ' ')} match</div>
                            </div>
                          </div>
                          <button
                            onClick={() => copyToClipboard(uriEntry.uri, `uri-${index}`)}
                            className="ml-3 p-1.5 rounded-md text-gray-400 hover:text-[#007aff] hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all opacity-0 group-hover:opacity-100"
                          >
                            {copiedField === `uri-${index}` ? <Check size={14} className="text-green-600" /> : <Copy size={14} strokeWidth={2} />}
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Notes Section */}
                {selectedItem.notes && (
                  <section>
                    <h3 className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold mb-2 px-1">Notes</h3>
                    <div className="bg-white dark:bg-gray-800 rounded-xl card-shadow p-4">
                      <div className="text-[13px] text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                        {selectedItem.notes}
                      </div>
                    </div>
                  </section>
                )}

                {/* Metadata */}
                <div className="text-center text-[11px] text-gray-400 dark:text-gray-500 font-medium py-3">
                  Created {selectedItem.createdAt ? new Date(selectedItem.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'just now'}
                  {' · '}
                  Modified {selectedItem.updatedAt ? new Date(selectedItem.updatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'just now'}
                </div>

              </div>
            </div>

          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-300 dark:text-gray-600">
            <div className="w-16 h-16 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-4 shadow-lg border border-gray-100 dark:border-gray-700">
              <Lock size={32} className="text-gray-300 dark:text-gray-600" strokeWidth={1.5} />
            </div>
            <h2 className="text-[15px] font-semibold text-gray-400 dark:text-gray-500 mb-1">No Item Selected</h2>
            <p className="text-[12px] text-gray-400 dark:text-gray-500">Select an item from the list to view details</p>
          </div>
        )}
      </div>

    </div >
  );
}
