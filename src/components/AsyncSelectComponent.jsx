import Select from 'react-select';

export default function AsyncSelectComponent({
  label = 'Seleccione una opción',
  placeholder = 'Buscar y seleccionar...',
  options = [],
  name,
  value,
  onChange,
  onSearch,
  error,
  isDisabled = false,
  isLoading = false,
  selected = null,
}) {
  const selectedOption =
    options.find((op) => String(op.value) === String(value)) ||
    (selected && String(selected.value) === String(value) ? selected : null);

  const handleChange = (option) => {
    onChange?.(
      {
        target: {
          name,
          value: option ? option.value : null,
        },
      },
      option,
    );
  };

  const handleInputChange = (inputValue, { action }) => {
    if (action === 'input-change') {
      onSearch?.(inputValue);
    }
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          {label}
        </label>
      )}

      <Select
        inputId={name}
        options={options}
        name={name}
        value={selectedOption}
        onChange={handleChange}
        onInputChange={handleInputChange}
        placeholder={placeholder}
        isClearable
        isSearchable
        isDisabled={isDisabled}
        isLoading={isLoading}
        filterOption={null}
        loadingMessage={() => 'Buscando resultados...'}
        noOptionsMessage={() => 'No se encontraron resultados'}
        className="text-sm"
        classNamePrefix="elegant-select"
        styles={{
          control: (base, state) => ({
            ...base,
            minHeight: '46px',
            borderRadius: '14px',
            borderColor: error
              ? '#ef4444'
              : state.isFocused
                ? '#2563eb'
                : '#cbd5e1',
            boxShadow: state.isFocused
              ? '0 0 0 3px rgba(37, 99, 235, 0.15)'
              : 'none',
            '&:hover': {
              borderColor: error ? '#ef4444' : '#2563eb',
            },
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected
              ? '#2563eb'
              : state.isFocused
                ? '#eff6ff'
                : 'white',
            color: state.isSelected ? 'white' : '#0f172a',
            cursor: 'pointer',
          }),
          menu: (base) => ({
            ...base,
            borderRadius: '14px',
            overflow: 'hidden',
            boxShadow: '0 12px 30px rgba(15, 23, 42, 0.12)',
          }),
        }}
      />

      {error && (
        <p className="mt-2 text-sm font-medium text-red-500">{error}</p>
      )}
    </div>
  );
}
