import { translate } from '../i18n';

export default function Form({ fields, form, setForm, onSubmit, isEditing, className = "grid grid-cols-4 gap-2 mb-6" }) {
    return (
        <form onSubmit={onSubmit} className={className}>
            {fields.map((field) =>  {
                if (field.type === 'select') {
                    return (
                        <select
                            key={field.name}
                            value={form[field.name] || ''}
                            onChange={(e) =>
                                setForm({ ...form, [field.name]: e.target.value })
                            }
                            className="border p-2 rounded h-10.5"
                        >
                            <option value="">{translate('common.select')} {field.label}</option>

                            {field.options.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    );
                }
                return (<input 
                    key={field.name}
                    type={field.type || 'text'}
                    placeholder={field.label}
                    value={form[field.name] || ''}
                    onChange={(event) => setForm({ ...form, [field.name]: event.target.value })}
                    className="border p-2 rounded h-10.5"
                />);
                
                
            })}
            <button type="submit" className="bg-blue-600 text-white px-4 rounded h-10.5">
                {isEditing ? translate('common.update') : translate('common.add')}
            </button>
        </form>
    );
}