import { useEffect } from 'react'
import { createPortal } from 'react-dom'

const CvModal = ({ src, onClose }) => {
    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [onClose]);

    return createPortal(
        <div className="cv-modal" onClick={onClose}>
            <div className="cv-modal__inner" onClick={e => e.stopPropagation()}>
                <div className="cv-modal__header">
                    <a href={src} download="AlanBerberov_CV.pdf" className="cv-modal__download">
                        download
                    </a>
                    <button className="cv-modal__close" onClick={onClose}>&times;</button>
                </div>
                <iframe src={src} className="cv-modal__frame" title="CV Preview" />
            </div>
        </div>,
        document.body
    );
};

export default CvModal;
