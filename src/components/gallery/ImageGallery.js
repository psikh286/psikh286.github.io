import { useState, useEffect, useCallback, useRef } from 'react'
import './gallery.css'

const ImageGallery = ({ images }) => {
    const [current, setCurrent] = useState(0);
    const [fullscreen, setFullscreen] = useState(false);
    const touchStart = useRef(null);

    useEffect(() => {
        setCurrent(0);
    }, [images]);

    const prev = useCallback(() => setCurrent(i => (i - 1 + images.length) % images.length), [images]);
    const next = useCallback(() => setCurrent(i => (i + 1) % images.length), [images]);

    useEffect(() => {
        if (!fullscreen) return;
        const handleKey = (e) => {
            if (e.key === 'Escape') setFullscreen(false);
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [fullscreen, prev, next]);

    const handleTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
    const handleTouchEnd = (e) => {
        if (touchStart.current === null) return;
        const diff = touchStart.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 60) { diff > 0 ? next() : prev(); }
        touchStart.current = null;
    };

    if (!images || images.length === 0) return null;

    return (
        <>
            <div className="gallery">
                <div
                    className="gallery__main"
                    onClick={() => setFullscreen(true)}
                    style={{ cursor: 'pointer' }}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <img src={images[current]} alt="" className="gallery__image" />
                    {images.length > 1 && (
                        <>
                            <button className="gallery__arrow gallery__arrow--left" onClick={(e) => { e.stopPropagation(); prev(); }}>&#8592;</button>
                            <button className="gallery__arrow gallery__arrow--right" onClick={(e) => { e.stopPropagation(); next(); }}>&#8594;</button>
                        </>
                    )}
                </div>
                {images.length > 1 && (
                    <div className="gallery__thumbs">
                        {images.map((img, i) => (
                            <button
                                key={i}
                                className={`gallery__thumb ${i === current ? 'gallery__thumb--active' : ''}`}
                                onClick={() => setCurrent(i)}
                            >
                                <img src={img} alt="" />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {fullscreen && (
                <div
                    className="gallery__modal"
                    onClick={() => setFullscreen(false)}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <button className="gallery__modal-close" onClick={() => setFullscreen(false)}>&times;</button>
                    <img src={images[current]} alt="" className="gallery__modal-image" onClick={(e) => e.stopPropagation()} />
                    {images.length > 1 && (
                        <>
                            <button className="gallery__modal-arrow gallery__modal-arrow--left" onClick={(e) => { e.stopPropagation(); prev(); }}>&#8592;</button>
                            <button className="gallery__modal-arrow gallery__modal-arrow--right" onClick={(e) => { e.stopPropagation(); next(); }}>&#8594;</button>
                        </>
                    )}
                    <div className="gallery__modal-counter">{current + 1} / {images.length}</div>
                </div>
            )}
        </>
    );
};

export default ImageGallery;
