import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { useLanguage } from '../App';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title }) => {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 110,
          backdropFilter: 'blur(8px)'
        }}>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
            className="glass"
            style={{ padding: '2.5rem', borderRadius: '24px', width: '100%', maxWidth: '400px', textAlign: 'center' }}
          >
            <div style={{ 
              backgroundColor: 'rgba(244, 63, 94, 0.1)', width: '64px', height: '64px', 
              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.5rem', color: '#f43f5e'
            }}>
              <AlertCircle size={32} />
            </div>
            
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#fff' }}>
              {title || t.delete_confirm}
            </h3>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button 
                onClick={onClose} 
                style={{ 
                  flex: 1, padding: '0.75rem', borderRadius: '12px', 
                  backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' 
                }}
              >
                {t.cancel}
              </button>
              <button 
                onClick={onConfirm} 
                style={{ 
                  flex: 1, padding: '0.75rem', borderRadius: '12px', 
                  backgroundColor: '#f43f5e', color: '#fff', fontWeight: 'bold' 
                }}
              >
                {t.yes}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;
