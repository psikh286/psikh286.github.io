import { useEffect } from 'react'

const CvModal = ({ src, onClose }) => {
    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [onClose]);

    return (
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
        </div>
    );
};

export default CvModal;
