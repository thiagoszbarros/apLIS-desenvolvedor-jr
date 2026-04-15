import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../App';

const DataTable = ({ columns, data, pagination, onPageChange, loading }) => {
  const { t } = useLanguage();

  if (loading) return <div style={{ color: 'var(--text-muted)', padding: '2rem' }}>{t.loading}</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass" style={{ overflow: 'hidden', borderRadius: '16px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
              {columns.map((col, idx) => (
                <th key={idx} style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border)', transition: 'background-color 0.2s' }} 
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.01)'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {columns.map((col, cIdx) => (
                    <td key={cIdx} style={{ padding: '1rem 1.5rem', color: 'var(--text-main)', fontSize: '0.9375rem' }}>
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                   Nenhum registro encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {pagination && pagination.total_pages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
          <button 
            disabled={pagination.page === 1}
            onClick={() => onPageChange(pagination.page - 1)}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.625rem 1rem', 
              borderRadius: '12px', backgroundColor: 'var(--bg-card)', color: 'var(--text-main)',
              opacity: pagination.page === 1 ? 0.5 : 1
            }}
          >
            <ChevronLeft size={18} /> {t.prev}
          </button>
          
          <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {pagination.page} / {pagination.total_pages}
          </span>

          <button 
            disabled={pagination.page === pagination.total_pages}
            onClick={() => onPageChange(pagination.page + 1)}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.625rem 1rem', 
              borderRadius: '12px', backgroundColor: 'var(--bg-card)', color: 'var(--text-main)',
              opacity: pagination.page === pagination.total_pages ? 0.5 : 1
            }}
          >
            {t.next} <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default DataTable;
