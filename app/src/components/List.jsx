import { translate } from '../i18n';

export default function List({ items, renderItem, onEdit, onDelete }) {
    return(
        <ul className="space-y-2">
            {items.map((item) => (
                <li
                    key={item.id}
                    className="flex justify-between items-center border p-3 rounded shadow-sm"
                >
                        <span>{renderItem(item)}</span>
                        <div>
                            <button
                                onClick={() => onEdit(item)}
                                className="bg-yellow-400 px-2 py-1 rounded m-2"
                            >{translate('common.edit')}</button>

                            <button
                                onClick={() => onDelete(item.id)}
                                className="bg-red-500 text-white px-2 py-1 rounded m-2"
                            >{translate('common.delete')}</button>
                        </div>
                </li>
            ))}
        </ul>
    );
}