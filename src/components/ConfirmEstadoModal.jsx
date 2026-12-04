import { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';

import {
  QuestionMarkCircleIcon,
  PlusCircleIcon,
  PencilSquareIcon,
  CheckCircleIcon,
  NoSymbolIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

const CONFIRM_TYPES = {
  confirm: {
    title: 'Confirmación',
    message: '¿Estás seguro de realizar esta operación?',
    confirmText: 'Confirmar',
    Icon: QuestionMarkCircleIcon,
    iconStyle: 'bg-sky-50 text-sky-700',
    buttonStyle: 'bg-sky-700 hover:bg-sky-800',
  },

  create: {
    title: 'Confirmar registro',
    message: '¿Estás seguro de registrar esta información?',
    confirmText: 'Registrar',
    Icon: PlusCircleIcon,
    iconStyle: 'bg-emerald-50 text-emerald-700',
    buttonStyle: 'bg-emerald-700 hover:bg-emerald-800',
  },

  edit: {
    title: 'Confirmar modificación',
    message: '¿Estás seguro de guardar los cambios realizados?',
    confirmText: 'Guardar cambios',
    Icon: PencilSquareIcon,
    iconStyle: 'bg-blue-50 text-blue-700',
    buttonStyle: 'bg-blue-700 hover:bg-blue-800',
  },

  status: {
    title: 'Cambiar estado',
    message: '¿Estás seguro de cambiar el estado de este registro?',
    confirmText: 'Cambiar estado',
    Icon: ArrowPathIcon,
    iconStyle: 'bg-amber-50 text-amber-700',
    buttonStyle: 'bg-amber-700 hover:bg-amber-800',
  },
};

export default function ConfirmModal({
  open,
  type = 'confirm',
  title,
  message,
  confirmText,
  cancelText = 'Cancelar',
  danger = false,
  loading = false,
  onConfirm,
  onClose,
}) {
  const titleId = useId();
  const messageId = useId();

  const config = CONFIRM_TYPES[type] ?? CONFIRM_TYPES.confirm;

  const Icon = danger ? ExclamationTriangleIcon : config.Icon;

  const iconStyle = danger ? 'bg-rose-50 text-rose-700' : config.iconStyle;

  const buttonStyle = danger
    ? 'bg-rose-700 hover:bg-rose-800'
    : config.buttonStyle;

  // BLOQUEAR SCROLL DEL FONDO
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  // CONTROLAR CIERRE
  const handleClose = () => {
    if (!loading) {
      onClose?.();
    }
  };

  return createPortal(
    <div
      className="
        fixed inset-0 z-100
        flex items-center justify-center
        bg-slate-900/40 p-4
        backdrop-blur-sm
      "
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={messageId}
        className="
          w-full max-w-md overflow-hidden
          rounded-2xl border border-slate-200
          bg-white shadow-2xl
        "
      >
        {/* CABECERA Y MENSAJE */}
        <div className="flex items-start gap-4 p-5">
          <div
            className={`
              flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-xl ${iconStyle}
            `}
          >
            <Icon className="h-6 w-6" />
          </div>

          <div className="min-w-0 flex-1">
            <h3 id={titleId} className="text-lg font-bold text-slate-900">
              {title ?? config.title}
            </h3>

            <p
              id={messageId}
              className="mt-2 text-sm leading-relaxed text-slate-500"
            >
              {message ?? config.message}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            aria-label="Cerrar confirmación"
            className="
              rounded-lg p-1.5 text-slate-400
              transition-colors
              hover:bg-slate-100 hover:text-slate-700
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        {/* FOOTER */}
        <div
          className="
            flex flex-wrap items-center justify-end gap-2
            border-t border-slate-100
            bg-slate-50 px-5 py-4
          "
        >
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            autoFocus
            className="
              rounded-lg border border-slate-200
              bg-white px-4 py-2
              text-sm font-semibold text-slate-600
              transition-all duration-200
              hover:bg-slate-100
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`
              inline-flex items-center justify-center gap-2
              rounded-lg px-4 py-2
              text-sm font-semibold text-white
              transition-all duration-200
              active:scale-95
              disabled:cursor-not-allowed
              disabled:opacity-50
              ${buttonStyle}
            `}
          >
            {loading ? (
              <ArrowPathIcon className="h-4 w-4 animate-spin" />
            ) : (
              <Icon className="h-4 w-4" />
            )}

            {loading ? 'Procesando...' : (confirmText ?? config.confirmText)}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
