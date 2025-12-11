import { createSignal, JSX } from 'solid-js';

// Type definitions
export interface ActionButton {
  label: string;
  onClick?: (e: Event) => void;
}

type AlertVariant = 'success' | 'error' | 'info' | 'warning' | 'basic';
type IconType = string | (() => JSX.Element);

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  subtitle?: string;
  message?: string;
  icon?: IconType;
  primaryAction?: ActionButton | null;
  secondaryAction?: ActionButton | null;
  closeOnPrimaryAction?: boolean;
  closeOnSecondaryAction?: boolean;
  visible?: boolean;
}

// Alert Component
const Alert = (props: AlertProps) => {
  const [isVisible, setIsVisible] = createSignal(props.visible !== false);

  const handleClose = () => {
    setIsVisible(false);
  };

  const variantConfig = {
    success: {
      container: 'border border-green-200 bg-green-50',
      icon: 'text-green-600',
      title: 'text-green-800',
      subtitle: 'text-green-700',
      primaryButton: 'bg-green-600 hover:bg-green-700 text-white',
      secondaryButton: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    },
    error: {
      container: 'border-2 border-red-600 bg-red-400/5',
      icon: 'text-red-600',
      title: 'text-red-600',
      subtitle: 'text-red-600',
      primaryButton: 'bg-red-600 hover:bg-red-700 text-white',
      secondaryButton: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    },
    info: {
      container: 'border border-blue-200 bg-blue-50',
      icon: 'text-blue-600',
      title: 'text-blue-800',
      subtitle: 'text-blue-700',
      primaryButton: 'bg-blue-600 hover:bg-blue-700 text-white',
      secondaryButton: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    },
    basic: {
      container: 'border border-slate-200 bg-white',
      icon: 'text-slate-700',
      title: 'text-slate-500',
      subtitle: 'text-slate-500',
      primaryButton: 'bg-blue-600 hover:bg-blue-700 text-white',
      secondaryButton: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    },
    warning: {
      container: 'border border-yellow-200 bg-yellow-50',
      icon: 'text-yellow-600',
      title: 'text-yellow-800',
      subtitle: 'text-yellow-700',
      primaryButton: 'bg-yellow-600 hover:bg-yellow-700 text-white',
      secondaryButton: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    },
  };

  const defaultIcons = {
    success: '✓',
    error: '✕',
    info: 'ⓘ',
    warning: '⚠',
  };

  const variant = props.variant || 'success';
  const config = variantConfig[variant];
  const icon = props.icon || defaultIcons[variant];

  // Default action handlers
  const defaultActions = {
    success: {
      primary: { label: 'Button', onClick: () => {} },
      secondary: { label: 'Button', onClick: () => {} },
    },
    error: {
      primary: { label: 'Button', onClick: () => {} },
      secondary: null,
    },
    info: {
      primary: { label: 'Button', onClick: () => {} },
      secondary: { label: 'Button', onClick: () => {} },
    },
    basic: {
      primary: { label: 'Button', onClick: () => {} },
      secondary: { label: 'Button', onClick: () => {} },
    },
    warning: {
      primary: { label: 'Button', onClick: () => {} },
      secondary: null,
    },
  };

  const primaryAction = props.primaryAction || defaultActions[variant].primary;
  const secondaryAction = props.secondaryAction !== undefined ? props.secondaryAction : defaultActions[variant].secondary;

  // Wrap primary action to handle close
  const wrappedPrimaryAction = primaryAction ? {
    ...primaryAction,
    onClick: (e) => {
      primaryAction.onClick?.(e);
      if (props.closeOnPrimaryAction !== false) {
        handleClose();
      }
    }
  } : null;

  // Wrap secondary action to handle close
  const wrappedSecondaryAction = secondaryAction ? {
    ...secondaryAction,
    onClick: (e) => {
      secondaryAction.onClick?.(e);
      if (props.closeOnSecondaryAction !== false) {
        handleClose();
      }
    }
  } : null;

  return (
    <div class="w-full max-w-2xl">
      {isVisible() && (
        <div class={`rounded-sm p-3 flex gap-4 ${config.container}`}>
          {/* Icon */}
          <div class={`flex-shrink-0 text-2xl ${config.icon} flex items-center justify-center w-6 h-6`}>
            {typeof icon === 'function' ? icon() : icon}
          </div>

          {/* Content */}
          <div class="flex-1 text-start text-sm">
            <h3 class={`font-medium ${config.title}`}>
              {props.title || 'Alert'}
            </h3>
            <p class={`font-normal ${config.subtitle}`}>
              {props.subtitle || props.message}
            </p>
          </div>

          {/* Actions */}
          <div class="flex-shrink-0 flex gap-2 items-center">
            {wrappedPrimaryAction && (
              <button
                onClick={wrappedPrimaryAction.onClick}
                class={`px-4 py-2 rounded font-medium text-sm transition-colors ${config.primaryButton}`}
              >
                {wrappedPrimaryAction.label}
              </button>
            )}

            {wrappedSecondaryAction && (
              <button
                onClick={wrappedSecondaryAction.onClick}
                class={`px-4 py-2 rounded font-medium text-sm transition-colors ${config.secondaryButton}`}
              >
                {wrappedSecondaryAction.label}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Alert;