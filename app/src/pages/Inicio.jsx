import { useTranslation } from 'react-i18next';

export default function Inicio() {
    const { t } = useTranslation();

    return (
        <div className="page-container" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '15px', color: '#2563eb' }}>{t('titulo_home')}</h1>
            
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '30px', color: '#4b5563' }}>
                {t('desc_home')}
            </p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '20px', marginBottom: '20px', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px' }}>
                {t('arq_titulo')}
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: '#f8fafc', padding: '15px 20px', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
                    <p style={{ lineHeight: '1.6', color: '#1e293b' }}>{t('decisao_php')}</p>
                </div>

                <div style={{ background: '#f8fafc', padding: '15px 20px', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
                    <p style={{ lineHeight: '1.6', color: '#1e293b' }}>{t('decisao_node')}</p>
                </div>

                <div style={{ background: '#f8fafc', padding: '15px 20px', borderRadius: '8px', borderLeft: '4px solid #0ea5e9' }}>
                    <p style={{ lineHeight: '1.6', color: '#1e293b' }}>{t('decisao_react')}</p>
                </div>

                <div style={{ background: '#fdf2f8', padding: '15px 20px', borderRadius: '8px', borderLeft: '4px solid #ec4899' }}>
                    <p style={{ lineHeight: '1.6', color: '#1e293b' }}>{t('decisao_i18n')}</p>
                </div>
            </div>
        </div>
    );
}