export function toYYYYMMDD(date) {
    if (!date) return '';

    const newDate = new Date(date);

    if(isNaN(newDate.getTime())) return '';

    const year = newDate.getFullYear();
    const month = String(newDate.getMonth() + 1).padStart(2, '0');
    const day = String(newDate.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export function toDDMMYYYY(date) {
    if (!date) return '';

    const d = new Date(date);

    if (isNaN(d.getTime())) return '';

    return d.toLocaleDateString('pt-BR');
}