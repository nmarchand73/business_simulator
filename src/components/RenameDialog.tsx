import { useState, useEffect } from 'react';
import { Dialog } from '@headlessui/react';
import { X, AlertCircle } from 'lucide-react';

interface RenameDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (newName: string) => void;
  currentName: string;
  maxLength?: number;
  allowedChars?: RegExp;
  title?: string;
}

export default function RenameDialog({
  isOpen,
  onClose,
  onConfirm,
  currentName,
  maxLength = 8,
  allowedChars = /^[a-zA-Z0-9$&@!'`~_(){}#-]*$/,
  title = 'Rename Session'
}: RenameDialogProps) {
  const [newName, setNewName] = useState(currentName);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setNewName(currentName);
      setError('');
    }
  }, [isOpen, currentName]);

  const validate = (value: string): string => {
    if (!value.trim()) {
      return 'Name cannot be empty';
    }
    if (value.length > maxLength) {
      return `Name must be ${maxLength} characters or less`;
    }
    if (!allowedChars.test(value)) {
      return 'Name contains invalid characters';
    }
    if (value === currentName) {
      return 'Name must be different from current name';
    }
    return '';
  };

  const handleChange = (value: string) => {
    setNewName(value);
    const validationError = validate(value);
    setError(validationError);
  };

  const handleConfirm = () => {
    const validationError = validate(newName);
    if (!validationError) {
      onConfirm(newName.trim());
      onClose();
    } else {
      setError(validationError);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !error) {
      handleConfirm();
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-sm w-full bg-white rounded-lg shadow-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Dialog.Title className="text-xl font-semibold text-gray-900">
              {title}
            </Dialog.Title>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Name (up to {maxLength} characters)
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => handleChange(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={maxLength}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                error
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-primary-500'
              }`}
              placeholder="Enter new name"
              autoFocus
            />
            <div className="flex items-center justify-between mt-1">
              {error ? (
                <div className="flex items-center space-x-1">
                  <AlertCircle size={14} className="text-red-500" />
                  <span className="text-xs text-red-600">{error}</span>
                </div>
              ) : (
                <span className="text-xs text-gray-500">Allowed: letters, numbers, $ & @ ! ' ` ~ _ ( ) { } # -</span>
              )}
              <span className="text-xs text-gray-500">{newName.length}/{maxLength}</span>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 btn btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={!!error || !newName.trim() || newName === currentName}
              className="flex-1 btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Rename
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}

