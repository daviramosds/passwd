import { useState, useEffect, type FormEvent } from 'react';
import {
  X, Loader2, Lock, FileText, CreditCard, User, Search, Key, File,
  Database, Mail, Server, HardDrive, Shield, Globe, Terminal,
  CreditCard as LicenseIcon, FileBadge, StickyNote, ArrowLeft, GripVertical, Trash2, Plus, Check, Eye, EyeOff
} from 'lucide-react';
import PasswordGenerator from './PasswordGenerator';
import WebsiteIcon from './WebsiteIcon';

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
}

interface CreateItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onItemCreated: () => void;
  editItem?: PasswordItem | null;
}

type Step = 'select' | 'form';

type UriMatchType = 'default' | 'base-domain' | 'host' | 'starts-with' | 'regex' | 'exact' | 'never';

interface UriEntry {
  uri: string;
  match: UriMatchType;
}

const URI_MATCH_OPTIONS: { value: UriMatchType; label: string; description: string }[] = [
  { value: 'default', label: 'Default', description: 'Smart matching' },
  { value: 'base-domain', label: 'Base Domain', description: 'Domain + subdomains' },
  { value: 'host', label: 'Host', description: 'Exact hostname' },
  { value: 'starts-with', label: 'Starts With', description: 'URL prefix' },
  { value: 'regex', label: 'RegEx', description: 'Pattern matching' },
  { value: 'exact', label: 'Exact', description: 'Exact URL only' },
  { value: 'never', label: 'Never', description: 'Never auto-fill' },
];

const getDefaultFormData = () => ({
  title: '',
  username: '',
  password: '',
  uris: [{ uri: '', match: 'default' as UriMatchType }] as UriEntry[],
  category: 'Login',
  notes: '',
  totp: '',
});

export default function CreateItemModal({ isOpen, onClose, onItemCreated, editItem }: CreateItemModalProps) {
  const [step, setStep] = useState<Step>(editItem ? 'form' : 'select');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showGenerator, setShowGenerator] = useState(false);
  const [showPasswordField, setShowPasswordField] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const [formData, setFormData] = useState(getDefaultFormData());

  const isEditMode = !!editItem;

  // Populate form when editing
  useEffect(() => {
    if (editItem && isOpen) {
      setFormData({
        title: editItem.title || '',
        username: editItem.username || '',
        password: editItem.password || '',
        uris: editItem.uris?.map(u => ({ uri: u.uri, match: u.match as UriMatchType })) || [{ uri: editItem.url || '', match: 'default' }],
        category: editItem.category || 'Login',
        notes: editItem.notes || '',
        totp: editItem.totp || '',
      });
      setStep('form');
    } else if (isOpen && !editItem) {
      setFormData(getDefaultFormData());
      setStep('select');
    }
  }, [editItem, isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setStep('select');
    setSearchTerm('');
    setShowAll(false);
    setShowGenerator(false);
    setFormData({
      title: '',
      username: '',
      password: '',
      uris: [{ uri: '', match: 'default' }],
      category: 'Login',
      notes: '',
      totp: '',
    });
    onClose();
  }

  const handleCategorySelect = (category: string) => {
    setFormData(prev => ({ ...prev, category }));
    setStep('form');
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Mock mode - just log and close
    setTimeout(() => {
      const validUris = formData.uris.filter(u => u.uri.trim() !== '');
      console.log(isEditMode ? 'Item updated (mock):' : 'Item created (mock):', {
        ...formData,
        uris: validUris.length > 0 ? validUris : [],
        url: validUris.length > 0 ? validUris[0].uri : '',
      });
      setLoading(false);
      onItemCreated();
      handleClose();
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addUri = () => {
    setFormData(prev => ({
      ...prev,
      uris: [...prev.uris, { uri: '', match: 'default' }]
    }));
  };

  const removeUri = (index: number) => {
    setFormData(prev => ({
      ...prev,
      uris: prev.uris.filter((_, i) => i !== index)
    }));
  };

  const updateUri = (index: number, field: 'uri' | 'match', value: string) => {
    setFormData(prev => ({
      ...prev,
      uris: prev.uris.map((uri, i) =>
        i === index ? { ...uri, [field]: value } : uri
      )
    }));
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newUris = [...formData.uris];
    const draggedItem = newUris[draggedIndex];
    newUris.splice(draggedIndex, 1);
    newUris.splice(index, 0, draggedItem);

    setFormData(prev => ({ ...prev, uris: newUris }));
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const CodeIcon = ({ size, className }: { size: number, className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
  );

  const ALL_OPTIONS = [
    { id: 'Login', label: 'Login', icon: Lock, color: 'text-[#4F46E5]', bg: 'bg-[#EEF2FF] dark:bg-[#4F46E5]/20' },
    { id: 'Secure Note', label: 'Secure Note', icon: StickyNote, color: 'text-[#F59E0B]', bg: 'bg-[#FFFBEB] dark:bg-[#F59E0B]/20' },
    { id: 'Credit Card', label: 'Credit Card', icon: CreditCard, color: 'text-[#10B981]', bg: 'bg-[#ECFDF5] dark:bg-[#10B981]/20' },
    { id: 'Identity', label: 'Identity', icon: User, color: 'text-[#06B6D4]', bg: 'bg-[#ECFEFF] dark:bg-[#06B6D4]/20' },
    { id: 'Password', label: 'Password', icon: Key, color: 'text-[#8B5CF6]', bg: 'bg-[#F5F3FF] dark:bg-[#8B5CF6]/20' },
    { id: 'Document', label: 'Document', icon: File, color: 'text-[#3B82F6]', bg: 'bg-[#EFF6FF] dark:bg-[#3B82F6]/20' },
    { id: 'Database', label: 'Database', icon: Database, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Driver License', label: 'Driver License', icon: LicenseIcon, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Crypto Wallet', label: 'Crypto Wallet', icon: HardDrive, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Membership', label: 'Membership', icon: FileBadge, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'SSH Key', label: 'SSH Key', icon: Terminal, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Bank Account', label: 'Bank Account', icon: CreditCard, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Email', label: 'Email', icon: Mail, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'API Credential', label: 'API Credential', icon: CodeIcon, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Software License', label: 'Software License', icon: FileText, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Passport', label: 'Passport', icon: Globe, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Medical Record', label: 'Medical Record', icon: Shield, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
    { id: 'Server', label: 'Server', icon: Server, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700' },
  ];

  const getIcon = (category: string, size = 24) => {
    const option = ALL_OPTIONS.find(opt => opt.id === category) || ALL_OPTIONS[0];
    const Icon = option.icon;
    return <Icon size={size} className={option.color} />;
  }

  const primaryOptions = ALL_OPTIONS.slice(0, 6);
  const filteredOptions = searchTerm
    ? ALL_OPTIONS.filter(opt => opt.label.toLowerCase().includes(searchTerm.toLowerCase()))
    : (showAll ? ALL_OPTIONS : primaryOptions);

  // SELECTION STEP - Compact
  if (step === 'select') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" onClick={handleClose}>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-[640px] overflow-hidden animate-[scaleIn_0.2s_ease-out] flex flex-col max-h-[80vh]" onClick={(e) => e.stopPropagation()}>

          {/* Header */}
          <div className="px-6 pt-6 pb-4 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[18px] font-bold text-gray-900 dark:text-gray-100 tracking-tight">Create New Item</h2>
              <button
                onClick={handleClose}
                className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all"
              >
                <X size={16} strokeWidth={2} />
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} strokeWidth={2} />
              <input
                type="text"
                placeholder="Search item types..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-[#007aff]/20 focus:border-[#007aff] outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500 text-[13px] font-normal text-gray-900 dark:text-gray-100"
                autoFocus
              />
            </div>
          </div>

          {/* Grid Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <div className="grid grid-cols-3 gap-2">
              {filteredOptions.map(opt => (
                <button
                  key={opt.label}
                  onClick={() => handleCategorySelect(opt.id)}
                  className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-gray-100 dark:border-gray-700 hover:border-[#007aff]/30 hover:bg-blue-50/30 dark:hover:bg-blue-900/20 transition-all text-center group bg-white dark:bg-gray-800 h-[90px] relative overflow-hidden active:scale-95"
                >
                  <div className={`w-10 h-10 rounded-lg ${opt.bg} ${opt.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                    {opt.id === 'API Credential' ? <CodeIcon size={18} /> : <opt.icon size={18} strokeWidth={2} />}
                  </div>
                  <span className="text-[12px] font-semibold text-gray-700 dark:text-gray-300 leading-tight">{opt.label}</span>
                </button>
              ))}
            </div>

            {!searchTerm && !showAll && (
              <div className="mt-4 flex justify-center">
                <button
                  onClick={() => setShowAll(true)}
                  className="px-4 py-1.5 text-[12px] font-semibold text-[#007aff] hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-full transition-all"
                >
                  Show all types
                </button>
              </div>
            )}
            {!searchTerm && showAll && (
              <div className="mt-4 flex justify-center">
                <button
                  onClick={() => setShowAll(false)}
                  className="px-4 py-1.5 text-[12px] font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all"
                >
                  Show less
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // FORM STEP - Compact
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" onClick={handleClose}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-[600px] overflow-hidden animate-[scaleIn_0.2s_ease-out] flex flex-col max-h-[85vh]" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="h-12 px-4 flex items-center justify-between flex-shrink-0 border-b border-gray-100 dark:border-gray-700">
          {!isEditMode && (
            <button
              onClick={() => setStep('select')}
              className="flex items-center gap-1.5 text-[#007aff] hover:text-[#0051d5] font-medium text-[13px] transition-colors"
            >
              <ArrowLeft size={14} strokeWidth={2} />
              Back
            </button>
          )}
          {isEditMode && <div />}

          <h2 className="text-[15px] font-semibold text-gray-900 dark:text-gray-100">{isEditMode ? 'Edit Item' : 'New Item'}</h2>

          <button
            onClick={handleClose}
            className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {error && (
            <div className="p-3 text-[12px] text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-lg font-medium">
              {error}
            </div>
          )}

          {/* Title + Icon */}
          <div className="bg-white dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 overflow-hidden shadow-sm p-4">
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden ${formData.uris.some(u => u.uri.trim()) ? 'bg-white dark:bg-gray-600' : 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-600 dark:to-gray-700'
                }`}>
                {formData.uris.some(u => u.uri.trim()) ? (
                  <WebsiteIcon url={formData.uris.find(u => u.uri.trim())?.uri} size={32} />
                ) : (
                  getIcon(formData.category, 24)
                )}
              </div>

              <div className="flex-1">
                <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1.5">Item Name</label>
                <input
                  type="text"
                  name="title"
                  required
                  autoFocus
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="My Account"
                  className="w-full bg-transparent border-none p-0 text-[15px] font-semibold text-gray-900 dark:text-gray-100 placeholder:text-gray-300 dark:placeholder:text-gray-500 focus:ring-0 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Credentials Card */}
          <div className="bg-white dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 overflow-hidden shadow-sm">
            {/* Username */}
            <div className="px-3 py-2.5 border-b border-gray-100 dark:border-gray-600 group">
              <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="username@example.com"
                className="w-full bg-transparent border-none p-0 text-[13px] text-gray-900 dark:text-gray-100 placeholder:text-gray-300 dark:placeholder:text-gray-500 focus:ring-0 outline-none"
              />
            </div>

            {/* Password */}
            <div className="px-3 py-2.5 group">
              <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1">Password</label>
              <div className="flex items-center gap-2">
                <input
                  type={showPasswordField ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  className="flex-1 bg-transparent border-none p-0 text-[13px] text-gray-900 dark:text-gray-100 placeholder:text-gray-300 dark:placeholder:text-gray-500 focus:ring-0 outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPasswordField(!showPasswordField)}
                  className="p-1.5 rounded-md text-gray-400 hover:text-[#007aff] hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all"
                  title={showPasswordField ? 'Hide password' : 'Show password'}
                >
                  {showPasswordField ? <EyeOff size={16} strokeWidth={2} /> : <Eye size={16} strokeWidth={2} />}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGenerator(!showGenerator)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${showGenerator
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-[#007aff] border border-blue-200 dark:border-blue-700'
                    : 'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 border border-transparent hover:bg-gray-200 dark:hover:bg-gray-500'
                    }`}
                >
                  Generate
                </button>
              </div>
              {showGenerator && (
                <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-600 rounded-lg">
                  <PasswordGenerator
                    isOpen={true}
                    onGenerate={(pass) => {
                      setFormData(prev => ({ ...prev, password: pass }));
                      setShowGenerator(false);
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Websites (Multiple with DnD) */}
          <div>
            <div className="flex items-center justify-between mb-2 px-1">
              <label className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">Websites</label>
              <button
                type="button"
                onClick={addUri}
                className="flex items-center gap-1 text-[11px] text-[#007aff] font-medium hover:text-[#0051d5] transition-colors"
              >
                <Plus size={12} strokeWidth={2.5} />
                Add Website
              </button>
            </div>

            <div className="space-y-1.5">
              {formData.uris.map((uriEntry, index) => (
                <div
                  key={index}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                  className={`bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 overflow-hidden shadow-sm transition-all ${draggedIndex === index ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
                    }`}
                >
                  <div className="flex items-center gap-2 p-2.5">
                    <button
                      type="button"
                      className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      <GripVertical size={14} strokeWidth={2} />
                    </button>

                    <div className="flex-1 space-y-2">
                      <input
                        type="url"
                        value={uriEntry.uri}
                        onChange={(e) => updateUri(index, 'uri', e.target.value)}
                        placeholder="https://example.com"
                        className="w-full px-2.5 py-1.5 rounded-md bg-gray-50 dark:bg-gray-600 border border-gray-200 dark:border-gray-500 focus:bg-white dark:focus:bg-gray-500 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[12px] text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all"
                      />

                      <select
                        value={uriEntry.match}
                        onChange={(e) => updateUri(index, 'match', e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-md bg-gray-50 dark:bg-gray-600 border border-gray-200 dark:border-gray-500 focus:bg-white dark:focus:bg-gray-500 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[11px] text-gray-700 dark:text-gray-300 transition-all cursor-pointer"
                      >
                        {URI_MATCH_OPTIONS.map(opt => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label} — {opt.description}
                          </option>
                        ))}
                      </select>
                    </div>

                    {formData.uris.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeUri(index)}
                        className="text-red-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-1.5 rounded-md transition-all"
                      >
                        <Trash2 size={14} strokeWidth={2} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1.5 px-1">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add notes about this item..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:bg-white dark:focus:bg-gray-600 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[13px] text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 resize-none leading-relaxed transition-all"
            />
          </div>

          {/* TOTP */}
          <div>
            <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1.5 px-1">Two-Factor Secret (Optional)</label>
            <input
              type="text"
              name="totp"
              value={formData.totp}
              onChange={handleChange}
              placeholder="JBSWY3DPEHPK3PXP"
              className="w-full h-9 px-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:bg-white dark:focus:bg-gray-600 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[12px] text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 font-mono uppercase transition-all"
            />
          </div>

        </form>

        {/* Footer */}
        <div className="h-14 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 flex items-center justify-end px-6 gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={handleClose}
            className="h-8 px-4 rounded-lg text-[13px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="h-8 px-6 rounded-lg text-[13px] font-semibold text-white bg-[#007aff] hover:bg-[#0051d5] shadow-sm hover:shadow-md transition-all disabled:opacity-60 flex items-center gap-1.5 active:scale-95"
          >
            {loading ? <Loader2 size={14} className="animate-spin" strokeWidth={2} /> : <Check size={14} strokeWidth={2.5} />}
            {loading ? 'Saving...' : (isEditMode ? 'Save Changes' : 'Save Item')}
          </button>
        </div>

      </div>
    </div>
  );
}
