import { useEffect, useState } from 'react';

import {
  XMarkIcon,
  PlusCircleIcon,
  PencilSquareIcon,
  IdentificationIcon,
  ReceiptPercentIcon,
  BanknotesIcon,
  CalendarDaysIcon,
  CheckIcon,
  PlusIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

import SelectComponent from '../../../components/Select';
import ElegantInput from '../../../components/ElegantInput';
import ElegantTextarea from '../../../components/ElegantTextarea';
import CreatableSelectComponent from '../../../components/CreatableSelectComponent';
import ConfirmEstadoModal from '../../../components/ConfirmEstadoModal';
import { MODALS, useModalManager } from '../../../hooks/useModalManager';
import { EgresosServices } from '../services';
import { getChangedFields } from '../../../helper/getChangedFields';
import { toast } from 'react-toastify';
import { egresoSchema, egresoUpdate } from '../schema';

const INITIAL_FORM = {
  categoria_egreso_id: '',
  beneficiario: '',
  concepto: '',
  monto: '',
  fecha: '',
  observaciones: '',
};

export default function EgresoModal({
  open,
  onClose,
  isEdit = false,
  id,
  dataLoad,
}) {
  const [form, setForm] = useState({ ...INITIAL_FORM });
  const [loading, setLoading] = useState(false);
  const [originalForm, setOriginalForm] = useState({});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const [loadingSave, setLoadingSave] = useState(false);

  const [gastos, setGastos] = useState([]);
  const [loadingGastos, setLoadingGastos] = useState(false);

  const { closeModal, isModalOpen, modalState, openModal } = useModalManager();

  const [beneficiarios, setBeneficiarios] = useState([]);

  const Icon = isEdit ? PencilSquareIcon : PlusCircleIcon;

  // INICIALIZAR FORMULARIO
  useEffect(() => {
    if (!open) return;

    const dataLoad = async () => {
      try {
        setLoading(true);
        setErrors({});
        setMessage('');

        if (isEdit && id) {
          const response = await EgresosServices.getByIdEgreso({ id });
          if (!response.ok) {
            throw new Error(response.message || 'No se pudo cargar el egreso');
          }
          setForm(response.data);
          setOriginalForm(response.data);
        } else {
          setForm({ ...INITIAL_FORM });
        }
      } catch (e) {
        setMessage(e.message || 'No se pudo guardar el egreso');
      } finally {
        setLoading(false);
      }
    };
    dataLoad();
  }, [open, isEdit, id]);

  // CARGAR CATEGORÍAS DE EGRESOS
  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const dataLoad = async () => {
      setLoadingGastos(true);
      setGastos([]);

      try {
        const response = await EgresosServices.getSelectCategorias();

        if (!response.ok) {
          throw new Error(response.message || 'No se pudo cargar los gastos');
        }

        const responseBeneficiario = await EgresosServices.getBeneficiarios();

        if (!responseBeneficiario.ok) {
          throw new Error(
            responseBeneficiario.message ||
              'No se pudo cargar los beneficiarios',
          );
        }

        if (!cancelled) {
          setGastos(Array.isArray(response.data) ? response.data : []);
          setBeneficiarios(
            Array.isArray(responseBeneficiario.data)
              ? responseBeneficiario.data
              : [],
          );
        }
      } catch (error) {
        if (!cancelled) {
          setMessage(error.message || 'Error al cargar las categorías');
        }
      } finally {
        if (!cancelled) {
          setLoadingGastos(false);
        }
      }
    };

    dataLoad();

    return () => {
      cancelled = true;
    };
  }, [open]);

  // CAMBIAR VALORES
  const handleChange = (eventOrName, value) => {
    const field =
      typeof eventOrName === 'string'
        ? { name: eventOrName, value }
        : (eventOrName.target ?? eventOrName);

    const { name, value: newValue } = field;

    setForm((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const handleValidated = () => {
    const payload = isEdit ? getChangedFields(originalForm, form) : form;
    if (isEdit && Object.keys(payload).length === 0) {
      toast.info('No realizaste ningún cambio');
      return;
    }
    const result = isEdit
      ? egresoUpdate.safeParse(payload)
      : egresoSchema.safeParse(payload);

    if (!result.success) {
      const { fieldErrors } = result.error.flatten();
      setErrors(fieldErrors);
      toast.error('Datos incorrectos');
      return;
    }
    openModal(isEdit ? MODALS.EDIT : MODALS.CREATE, result.data);
  };

  // GUARDAR EGRESO
  const handleSubmit = async () => {
    setErrors({});
    setMessage('');
    try {
      setLoadingSave(true);
      const payload = {
        ...form,
        categoria_egreso_id: Number(form.categoria_egreso_id),
        monto: Number(form.monto),
      };

      console.log(payload);
      const response = isEdit
        ? await EgresosServices.update({ id, body: payload })
        : await EgresosServices.create({ body: payload });

      if (!response.ok) {
        throw new Error(response.message || 'No se pudo crear el egreso');
      }
      closeModal();
      onClose();
      dataLoad();
    } catch (error) {
      closeModal();
      setMessage(
        error.response?.data?.message ||
          error.message ||
          'No se pudo guardar el egreso',
      );
    } finally {
      setLoadingSave(false);
    }
  };

  // NO MOSTRAR LA MODAL SI ESTÁ CERRADA
  if (!open) return null;

  return (
    <>
      {' '}
      <div
        className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-slate-900/50 p-4
        backdrop-blur-sm
      "
      >
        {/* CONTENEDOR DE LA MODAL */}
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="egreso-modal-title"
          className="
          flex max-h-[90dvh] w-full max-w-2xl flex-col
          overflow-hidden rounded-2xl
          border border-slate-200
          bg-white shadow-2xl
        "
        >
          {/* CABECERA */}
          <div className="flex shrink-0 items-start gap-3 border-b border-slate-100 px-6 py-5">
            <div
              className={`
              flex h-11 w-11 shrink-0
              items-center justify-center rounded-xl
              ${
                isEdit
                  ? 'bg-blue-50 text-blue-700'
                  : 'bg-emerald-50 text-emerald-700'
              }
            `}
            >
              <Icon className="h-6 w-6" />
            </div>

            <div className="flex-1">
              <h2
                id="egreso-modal-title"
                className="text-lg font-bold text-slate-900"
              >
                {isEdit ? 'Editar egreso' : 'Registrar nuevo egreso'}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {isEdit
                  ? 'Actualiza la información del egreso registrado.'
                  : 'Completa la información del gasto realizado por la OTB.'}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              aria-label="Cerrar modal"
              className="
              rounded-lg p-2 text-slate-400
              transition-colors
              hover:bg-slate-100 hover:text-slate-700
              disabled:opacity-50
            "
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* FORMULARIO */}
          <div className="flex min-h-0 flex-1 flex-col">
            {/* CUERPO CON SCROLL */}
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">
              <fieldset disabled={saving} className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <SelectComponent
                    label="Tipo de egreso"
                    name="categoria_egreso_id"
                    options={gastos}
                    value={form.categoria_egreso_id}
                    onChange={handleChange}
                    error={errors.categoria_egreso_id}
                    isDisabled={loading || loadingGastos || saving}
                    placeholder={
                      loadingGastos
                        ? 'Cargando categorías...'
                        : 'Seleccionar categoría'
                    }
                  />

                  <CreatableSelectComponent
                    label="Beneficiario / proveedor"
                    name="beneficiario"
                    options={beneficiarios}
                    value={form.beneficiario}
                    onChange={handleChange}
                    onCreateOption={(newOption) => {
                      setBeneficiarios((prev) => [...prev, newOption]);
                    }}
                    error={errors.beneficiario}
                    placeholder="Buscar o crear beneficiario"
                    isDisabled={saving}
                    required
                  />

                  <div className="md:col-span-2">
                    <ElegantInput
                      label="Concepto del egreso"
                      name="concepto"
                      value={form.concepto}
                      onChange={handleChange}
                      placeholder="Ej: Compra de tuberías PVC"
                      error={errors.concepto}
                      required
                      icon={<ReceiptPercentIcon className="h-5 w-5" />}
                    />
                  </div>

                  <ElegantInput
                    label="Monto (Bs)"
                    name="monto"
                    type="number"
                    value={form.monto}
                    onChange={handleChange}
                    placeholder="0.00"
                    error={errors.monto}
                    required
                    icon={<BanknotesIcon className="h-5 w-5" />}
                  />

                  <ElegantInput
                    label="Fecha"
                    name="fecha"
                    type="date"
                    value={form.fecha}
                    onChange={handleChange}
                    error={errors.fecha}
                    required
                    icon={<CalendarDaysIcon className="h-5 w-5" />}
                  />
                </div>

                <ElegantTextarea
                  label="Observaciones"
                  name="observaciones"
                  value={form.observaciones}
                  onChange={handleChange}
                  placeholder="Detalles adicionales del egreso"
                  error={errors.observaciones}
                  required
                  rows={3}
                />
              </fieldset>

              {/* MENSAJE DE ERROR */}
              {message && (
                <div
                  role="alert"
                  className="
                  rounded-lg border border-rose-200
                  bg-rose-50 px-4 py-3
                  text-sm font-medium text-rose-700
                "
                >
                  {message}
                </div>
              )}
            </div>

            {/* FOOTER */}
            <div
              className="
              flex shrink-0 flex-wrap items-center justify-end gap-3
              border-t border-slate-100
              bg-slate-50 px-6 py-4
            "
            >
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="
                rounded-lg border border-slate-200
                bg-white px-4 py-2.5
                text-sm font-semibold text-slate-600
                transition-colors hover:bg-slate-100
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
              >
                Cancelar
              </button>

              <button
                onClick={handleValidated}
                disabled={
                  saving ||
                  loading ||
                  loadingGastos ||
                  gastos.length === 0 ||
                  !form.categoria_egreso_id ||
                  (isEdit && !id)
                }
                className="
                inline-flex items-center justify-center gap-2
                rounded-lg bg-emerald-700
                px-4 py-2.5 text-sm font-semibold text-white
                transition-all duration-200
                hover:bg-emerald-800
                active:scale-95
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
              >
                {saving ? (
                  <ArrowPathIcon className="h-4 w-4 animate-spin" />
                ) : isEdit ? (
                  <CheckIcon className="h-4 w-4" />
                ) : (
                  <PlusIcon className="h-4 w-4" />
                )}

                {saving
                  ? 'Guardando...'
                  : isEdit
                    ? 'Guardar cambios'
                    : 'Registrar egreso'}
              </button>
            </div>
          </div>
        </div>
      </div>
      <ConfirmEstadoModal
        open={isModalOpen(isEdit ? MODALS.EDIT : MODALS.CREATE)}
        onConfirm={handleSubmit}
        onClose={closeModal}
        loading={loadingSave}
        type={isEdit ? 'edit' : 'create'}
      />
    </>
  );
}
