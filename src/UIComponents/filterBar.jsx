export default function FilterBar({ label, filters, value, onChange }) {
    return (
        <div role="group" aria-label={label} className="mt-3 mb-6 flex flex-wrap gap-x-6 gap-y-2">
            {filters.map((filter) => (
                <button
                    key={filter.id}
                    type="button"
                    aria-pressed={value === filter.id}
                    className={`cursor-pointer border-b-2 pb-1 text-base ${
                        value === filter.id ? "border-[#102bef] text-white" : "border-transparent text-neutral-400 hover:text-white"
                    }`}
                    onClick={() => onChange(filter.id)}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}
