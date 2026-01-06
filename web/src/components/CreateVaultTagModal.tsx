import { useState, useEffect } from 'react';
import { X, Check, Tag } from 'lucide-react';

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

interface CreateVaultTagModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'vault' | 'tag';
  onCreateVault?: (vault: Vault) => void;
  onCreateTag?: (tag: Tag) => void;
}

const PRESET_COLORS = [
  '#007aff', '#34c759', '#ff9500', '#af52de',
  '#5856d6', '#ff3b30', '#00c7be', '#ff2d55',
  '#30b0c7', '#a2845e', '#8e8e93', '#636366'
];

const VAULT_ICONS = ['📁', '🏠', '💼', '👨‍👩‍👧‍👦', '🔒', '💰', '🎮', '📚', '🏢', '🌐', '🎨', '🎵', '📧', '🛒', '💳', '🏦'];

export default function CreateVaultTagModal({
  isOpen,
  onClose,
  type,
  onCreateVault,
  onCreateTag
}: CreateVaultTagModalProps) {
  const [name, setName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('📁');
  const [selectedColor, setSelectedColor] = useState('#007aff');
  const [customColor, setCustomColor] = useState('');
  const [showCustomColor, setShowCustomColor] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName('');
      setSelectedIcon('📁');
      setSelectedColor('#007aff');
      setCustomColor('');
      setShowCustomColor(false);
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name.trim()) {
      setError(`Please enter a ${type} name`);
      return;
    }

    const finalColor = showCustomColor && customColor ? customColor : selectedColor;

    if (type === 'vault' && onCreateVault) {
      onCreateVault({
        id: `vault-${Date.now()}`,
        name: name.trim(),
        icon: selectedIcon,
        color: finalColor
      });
    } else if (type === 'tag' && onCreateTag) {
      onCreateTag({
        id: `tag-${Date.now()}`,
        name: name.trim(),
        color: finalColor
      });
    }

    onClose();
  };

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    setShowCustomColor(false);
  };

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomColor(e.target.value);
    setSelectedColor(e.target.value);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-[400px] overflow-hidden animate-[scaleIn_0.2s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="h-14 px-5 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg"
              style={{ backgroundColor: showCustomColor && customColor ? customColor : selectedColor }}
            >
              {type === 'vault' ? (
                <span className="text-lg">{selectedIcon}</span>
              ) : (
                <Tag size={20} strokeWidth={2} />
              )}
            </div>
            <div>
              <h2 className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">
                {type === 'vault' ? 'New Vault' : 'New Tag'}
              </h2>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                {type === 'vault' ? 'Create a new vault to organize your items' : 'Create a new tag to categorize items'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5">
          {error && (
            <div className="p-3 text-[12px] text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-lg font-medium">
              {error}
            </div>
          )}

          {/* Name Input */}
          <div>
            <label className="block text-[12px] font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {type === 'vault' ? 'Vault Name' : 'Tag Name'}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              placeholder={type === 'vault' ? 'e.g., Work, Personal, Family' : 'e.g., Important, Finance, Social'}
              className="w-full h-10 px-3 text-[13px] bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-gray-900 dark:text-gray-100 transition-all"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
          </div>

          {/* Icon Selection (Vault only) */}
          {type === 'vault' && (
            <div>
              <label className="block text-[12px] font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Icon
              </label>
              <div className="flex flex-wrap gap-1.5">
                {VAULT_ICONS.map(icon => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setSelectedIcon(icon)}
                    className={`w-9 h-9 rounded-lg text-lg flex items-center justify-center transition-all ${selectedIcon === icon
                      ? 'bg-[#007aff] shadow-md scale-105'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          <div>
            <label className="block text-[12px] font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Color
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {PRESET_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleColorSelect(color)}
                  className={`w-8 h-8 rounded-full transition-all ${selectedColor === color && !showCustomColor
                    ? 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-800 ring-gray-400 scale-110'
                    : 'hover:scale-110'
                    }`}
                  style={{ backgroundColor: color }}
                />
              ))}
              <button
                type="button"
                onClick={() => setShowCustomColor(true)}
                className={`w-8 h-8 rounded-full border-2 border-dashed transition-all flex items-center justify-center ${showCustomColor
                  ? 'border-[#007aff] bg-blue-50 dark:bg-blue-900/30'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                  }`}
                title="Custom color"
              >
                <span className="text-[10px] font-bold text-gray-400">+</span>
              </button>
            </div>

            {/* Custom Color Picker */}
            {showCustomColor && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <input
                  type="color"
                  value={customColor || '#007aff'}
                  onChange={handleCustomColorChange}
                  className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0"
                />
                <div className="flex-1">
                  <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1">Custom Color</label>
                  <input
                    type="text"
                    value={customColor}
                    onChange={(e) => {
                      setCustomColor(e.target.value);
                      if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                        setSelectedColor(e.target.value);
                      }
                    }}
                    placeholder="#007aff"
                    className="w-full h-7 px-2 text-[12px] font-mono bg-white dark:bg-gray-600 border border-gray-200 dark:border-gray-500 rounded-md outline-none text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div
                  className="w-10 h-10 rounded-lg shadow-inner border border-gray-200 dark:border-gray-600"
                  style={{ backgroundColor: customColor || '#007aff' }}
                />
              </div>
            )}
          </div>

          {/* Preview */}
          <div>
            <label className="block text-[12px] font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Preview
            </label>
            <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
              {type === 'vault' ? (
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md"
                    style={{ backgroundColor: showCustomColor && customColor ? customColor : selectedColor }}
                  >
                    <span className="text-lg">{selectedIcon}</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-gray-900 dark:text-gray-100">
                      {name || 'Vault Name'}
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">0 items</p>
                  </div>
                </div>
              ) : (
                <div className="inline-flex">
                  <span
                    className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-white shadow-sm"
                    style={{ backgroundColor: showCustomColor && customColor ? customColor : selectedColor }}
                  >
                    {name || 'Tag Name'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-16 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700 flex items-center justify-end px-5 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-5 rounded-lg text-[13px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="h-9 px-6 rounded-lg text-[13px] font-semibold text-white shadow-sm hover:shadow-md transition-all flex items-center gap-2 active:scale-95"
            style={{ backgroundColor: showCustomColor && customColor ? customColor : selectedColor }}
          >
            <Check size={16} strokeWidth={2.5} />
            Create {type === 'vault' ? 'Vault' : 'Tag'}
          </button>
        </div>
      </div>
    </div>
  );
}
