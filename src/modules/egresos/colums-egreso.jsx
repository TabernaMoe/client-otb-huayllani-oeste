import {
  PencilIcon,
  NoSymbolIcon,
  CheckCircleIcon,
  EyeIcon,
} from '@heroicons/react/24/outline';

export const getColumns = ({ onEditar, onChangeStatus, onVerEgreso }) => [
  {
    accessorKey: 'numero_recibo',
    header: 'RECIBO',
  },
  {
    accessorKey: 'fecha',
    header: 'FECHA',
  },
  {
    accessorKey: 'nombre_gasto',
    header: 'GASTO',
  },
  {
    accessorKey: 'beneficiario',
    header: 'BENEFICIARIO',
  },
  {
    accessorKey: 'concepto',
    header: 'CONCEPTO',
  },
  {
    accessorKey: 'monto',
    header: 'MONTO',
  },
  {
    accessorKey: 'observaciones',
    header: 'OBSERVACION',
  },
  {
    accessorKey: 'estado',
    header: 'ESTADO',
    cell: ({ getValue }) => {
      const estado = getValue();

      return (
        <span
          className={`
          inline-flex items-center gap-1.5
          rounded-full border px-2.5 py-1
          text-xs font-medium whitespace-nowrap
          ${
            estado
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : 'border-rose-200 bg-rose-50 text-rose-700'
          }
        `}
        >
          <span
            className={`
            h-1.5 w-1.5 rounded-full
            ${estado ? 'bg-emerald-500' : 'bg-rose-500'}
          `}
          />

          {estado ? 'Habilitado' : 'Deshabilitado'}
        </span>
      );
    },
  },
  {
    id: 'acciones',
    header: 'ACCIONES',
    cell: ({ row }) => {
      const { id, estado } = row.original;
      const habilitado = estado === true;
      return (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onVerEgreso(row.original)}
            className="
                inline-flex items-center justify-center gap-1.5
                rounded-md border border-blue-200
                bg-blue-50 px-2 py-1
                text-xs font-medium text-blue-700
                whitespace-nowrap
                transition-all duration-200
                hover:border-blue-300 hover:bg-blue-100
                active:scale-95
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-500"
          >
            <EyeIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Ver egreso</span>
          </button>
          <button
            type="button"
            onClick={() => onEditar(id)}
            className="
            inline-flex items-center justify-center gap-2
            rounded-lg border border-slate-200
            bg-white px-3 py-2
            text-xs font-semibold text-slate-700
            shadow-sm transition-all duration-200
            hover:border-emerald-200
            hover:bg-emerald-50
            hover:text-emerald-700
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-emerald-500
          "
          >
            <PencilIcon size={16} strokeWidth={1.8} />
            <span>EDITAR</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeStatus(id)}
            className={`
                inline-flex items-center justify-center gap-1.5
                rounded-md border px-3 py-2
                text-xs font-medium
                whitespace-nowrap
                transition-all duration-200
                active:scale-95
                focus-visible:outline-none
                focus-visible:ring-2
                ${
                  habilitado
                    ? `border-rose-200 bg-rose-50 text-rose-700
                    hover:bg-rose-100 focus-visible:ring-rose-500`
                    : `border-emerald-200 bg-emerald-50 text-emerald-700
                    hover:bg-emerald-100 focus-visible:ring-emerald-500`
                }
            `}
          >
            {habilitado ? (
              <NoSymbolIcon className="h-3.5 w-3.5" />
            ) : (
              <CheckCircleIcon className="h-3.5 w-3.5" />
            )}

            <span>{habilitado ? 'Deshabilitar' : 'Habilitar'}</span>
          </button>
        </div>
      );
    },
  },
];
