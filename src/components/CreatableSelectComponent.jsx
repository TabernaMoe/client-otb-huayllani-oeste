import { useId } from 'react';
import CreatableSelect from 'react-select/creatable';

export default function CreatableSelectComponent({
  label,
  name,
  options = [],
  value,
  onChange,
  onCreateOption,
  error,
  required = false,
  isDisabled = false,
  isLoading = false,
  isClearable = true,
  placeholder = 'Buscar o crear una opción',
  className = '',
}) {
  const inputId = useId();

  // OBTENER LA OPCIÓN SELECCIONADA
  const selectedOption =
    value !== null && value !== undefined && value !== ''
      ? (options.find((option) => option.value === value) ?? {
          value,
          label: String(value),
        })
      : null;

  // SELECCIONAR UNA OPCIÓN EXISTENTE
  const handleChange = (option) => {
    onChange?.({
      target: {
        name,
        value: option?.value ?? '',
      },
    });
  };

  // CREAR UNA NUEVA OPCIÓN
  const handleCreate = (inputValue) => {
    const newValue = inputValue.trim();

    if (!newValue) return;

    const newOption = {
      value: newValue,
      label: newValue,
    };

    onCreateOption?.(newOption);

    onChange?.({
      target: {
        name,
        value: newValue,
      },
    });
  };

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {/* LABEL */}
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-slate-700"
        >
          {label}

          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      {/* SELECT */}
      <CreatableSelect
        inputId={inputId}
        name={name}
        options={options}
        value={selectedOption}
        onChange={handleChange}
        onCreateOption={handleCreate}
        placeholder={placeholder}
        isSearchable
        isClearable={isClearable}
        isDisabled={isDisabled}
        isLoading={isLoading}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        noOptionsMessage={() => 'No se encontraron opciones'}
        loadingMessage={() => 'Cargando opciones...'}
        formatCreateLabel={(inputValue) => `Crear "${inputValue}"`}
        menuPortalTarget={
          typeof document !== 'undefined' ? document.body : null
        }
        menuPosition="fixed"
        styles={{
          container: (base) => ({
            ...base,
            width: '100%',
            fontSize: '14px',
          }),

          control: (base, state) => ({
            ...base,
            minHeight: '44px',
            borderRadius: '10px',
            backgroundColor: state.isDisabled ? '#f8fafc' : '#ffffff',

            borderColor: error
              ? '#ef4444'
              : state.isFocused
                ? '#059669'
                : '#cbd5e1',

            boxShadow: state.isFocused
              ? `0 0 0 2px ${error ? '#fee2e2' : '#d1fae5'}`
              : 'none',

            cursor: state.isDisabled ? 'not-allowed' : 'pointer',

            '&:hover': {
              borderColor: error ? '#ef4444' : '#059669',
            },
          }),

          valueContainer: (base) => ({
            ...base,
            padding: '4px 12px',
          }),

          placeholder: (base) => ({
            ...base,
            color: '#94a3b8',
            fontSize: '14px',
          }),

          singleValue: (base) => ({
            ...base,
            color: '#0f172a',
            fontWeight: 500,
          }),

          input: (base) => ({
            ...base,
            color: '#0f172a',
          }),

          menu: (base) => ({
            ...base,
            borderRadius: '10px',
            overflow: 'hidden',
            border: '1px solid #e2e8f0',
            boxShadow: '0 8px 20px rgba(15, 23, 42, 0.10)',
          }),

          menuList: (base) => ({
            ...base,
            padding: '5px',
          }),

          option: (base, state) => ({
            ...base,
            borderRadius: '6px',
            padding: '10px 12px',
            cursor: 'pointer',
            fontSize: '14px',

            backgroundColor: state.isSelected
              ? '#047857'
              : state.isFocused
                ? '#ecfdf5'
                : '#ffffff',

            color: state.isSelected
              ? '#ffffff'
              : state.data.__isNew__
                ? '#047857'
                : '#334155',

            fontWeight: state.data.__isNew__ ? 600 : 400,

            '&:active': {
              backgroundColor: '#d1fae5',
              color: '#047857',
            },
          }),

          indicatorSeparator: (base) => ({
            ...base,
            backgroundColor: '#e2e8f0',
          }),

          dropdownIndicator: (base) => ({
            ...base,
            color: '#94a3b8',
          }),

          clearIndicator: (base) => ({
            ...base,
            color: '#94a3b8',
            cursor: 'pointer',
          }),

          menuPortal: (base) => ({
            ...base,
            zIndex: 9999,
          }),
        }}
      />

      {/* MENSAJE DE ERROR */}
      {error && (
        <p id={`${inputId}-error`} className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
