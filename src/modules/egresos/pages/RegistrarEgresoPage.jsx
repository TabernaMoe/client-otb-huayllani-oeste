import { useCallback, useEffect, useMemo, useState } from 'react';
import { BanknotesIcon, PlusIcon } from '@heroicons/react/24/outline';
import { EgresosServices } from '../services';
import DataTableLocal from '../../../components/DataTableLocal';
import { getColumns } from '../colums-egreso';
import { MODALS, useModalManager } from '../../../hooks/useModalManager';
import RegistrarEgresoModal from './RegistrarEgresoModal';
import ConfirmEstadoModal from '../../../components/ConfirmEstadoModal';
import { toast } from 'react-toastify';
import { imprimirEgreso } from '../imprimirEgreso';

export default function RegistrarEgresoView() {
  const { closeModal, isModalOpen, modalState, openModal } = useModalManager();
  const [loading, setLoading] = useState(false);
  const [egresos, setEgresos] = useState([]);

  const [loadinEstado, setLoadingEstado] = useState(false);

  const cargarDatos = useCallback(async () => {
    try {
      setLoading(true);
      const [egresosResponse] = await Promise.all([EgresosServices.getAll()]);

      if (!egresosResponse.ok) {
        throw new Error(
          egresosResponse.message || 'No se pudo cargar los egresos',
        );
      }
      setEgresos(
        Array.isArray(egresosResponse?.data) ? egresosResponse.data : [],
      );
    } catch (e) {
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  const columns = useMemo(
    () =>
      getColumns({
        onEditar: (id) => {
          openModal(MODALS.EDIT, id);
        },
        onChangeStatus: (id) => {
          openModal(MODALS.STATUS, id);
        },
        onVerEgreso: (row) => {
          imprimirEgreso(row);
        },
      }),
    [],
  );

  const handleEstado = async () => {
    try {
      setLoadingEstado(true);
      const response = await EgresosServices.changeStatus({
        id: modalState.data,
      });
      if (!response.ok) {
        throw new Error(response.message || 'No se pudo cambiar de estado');
      }
      closeModal();
      cargarDatos();
    } catch (e) {
      closeModal();
      toast.error(
        e instanceof Error ? e.message : 'Algo salio mal, intentelo mas tarde',
      );
    } finally {
      setLoadingEstado(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* CABECERA */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="
          flex h-12 w-12 shrink-0 items-center justify-center
          rounded-xl bg-emerald-50 text-emerald-700
        "
          >
            <BanknotesIcon className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Gestión de egresos
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Administra y registra las salidas de dinero de la OTB.
            </p>
          </div>
        </div>

        {/* BOTÓN CREAR */}
        <button
          type="button"
          onClick={() => openModal(MODALS.CREATE)}
          className="
        inline-flex items-center justify-center gap-2
        rounded-lg bg-emerald-700 px-4 py-2.5
        text-sm font-semibold text-white
        shadow-sm transition-all duration-200
        hover:bg-emerald-800
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-emerald-500
        focus-visible:ring-offset-2
      "
        >
          <PlusIcon className="h-5 w-5" />
          Nuevo egreso
        </button>
      </div>
      <DataTableLocal columns={columns} data={egresos} loading={loading} />

      <RegistrarEgresoModal
        open={isModalOpen(MODALS.CREATE)}
        onClose={closeModal}
        dataLoad={cargarDatos}
      />
      <RegistrarEgresoModal
        open={isModalOpen(MODALS.EDIT)}
        onClose={closeModal}
        dataLoad={cargarDatos}
        id={modalState.data}
        isEdit={true}
      />

      <ConfirmEstadoModal
        onClose={closeModal}
        open={isModalOpen(MODALS.STATUS)}
        loading={loadinEstado}
        onConfirm={handleEstado}
        type="status"
      />
    </div>
  );
}
