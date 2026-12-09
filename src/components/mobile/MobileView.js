import { useRef, useState, useEffect } from 'react'
import './mobile.css'
import DetailPanel from '../detail/DetailPanel'
import resume from '../../img/AlanBerberov_CV.pdf'
import gitHub from '../../img/linkLogos/github.svg'
import linkedIn from '../../img/linkLogos/linkedin.svg'
import itch from '../../img/linkLogos/itch-io.svg'
import email from '../../img/linkLogos/email.svg'

const MobileView = ({ sections, flatList, selectedIndex, onSelect }) => {
    const touchStart = useRef(null);
    const [hasSwiped, setHasSwiped] = useState(false);
    const [showHint, setShowHint] = useState(true);

    useEffect(() => {
        if (hasSwiped) { setShowHint(false); return; }
        const t1 = setTimeout(() => setShowHint(false), 3000);
        const t2 = setTimeout(() => setShowHint(true), 10000);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, [hasSwiped]);

    const handleTouchStart = (e) => {
        if (e.target.closest('.gallery__modal') || e.target.closest('.gallery__thumbs')) return;
        touchStart.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        if (touchStart.current === null) return;
        const diff = touchStart.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 60) {
            setHasSwiped(true);
            setShowHint(false);
            if (diff > 0 && selectedIndex < flatList.length - 1) {
                onSelect(selectedIndex + 1);
            } else if (diff < 0 && selectedIndex > 0) {
                onSelect(selectedIndex - 1);
            }
        }
        touchStart.current = null;
    };

    const getSectionForIndex = (idx) => {
        let count = 0;
        for (const section of sections) {
            if (idx < count + section.items.length) {
                return section.section;
            }
            count += section.items.length;
        }
        return '';
    };

    const buildDots = () => {
        const dots = [];
        sections.forEach((section, si) => {
            if (si > 0) {
                dots.push(<span key={`sep-${si}`} className="mobile__dot-sep">|</span>);
            }
            section.items.forEach((_, i) => {
                const globalIdx = sections.slice(0, si).reduce((sum, s) => sum + s.items.length, 0) + i;
                dots.push(
                    <button
                        key={globalIdx}
                        className={`mobile__dot ${globalIdx === selectedIndex ? 'mobile__dot--active' : ''}`}
                        onClick={() => onSelect(globalIdx)}
                    />
                );
            });
        });
        return dots;
    };

    return (
        <div className="mobile">
            <div className="mobile__header">
                <div>
                    <h1 className="mobile__name">ALAN BERBEROV</h1>
                    <p className="mobile__role">Game Programmer</p>
                </div>
                <div className="mobile__links">
                    <a href="https://github.com/psikh286" target="_blank" rel="noreferrer">
                        <img src={gitHub} alt="GitHub" />
                    </a>
                    <a href="mailto:alan@berberov.dev" target="_blank" rel="noreferrer">
                        <img src={email} alt="Email" />
                    </a>
                    <a href="https://www.linkedin.com/in/alan-berberov-53844027a/" target="_blank" rel="noreferrer">
                        <img src={linkedIn} alt="LinkedIn" />
                    </a>
                    <a href="https://psikh286.itch.io/" target="_blank" rel="noreferrer">
                        <img src={itch} alt="itch.io" />
                    </a>
                    <a href={resume} target="_blank" rel="noreferrer" className="mobile__cv">
                        CV
                    </a>
                </div>
            </div>

            <div className="mobile__nav">
                <button
                    className="mobile__nav-arrow"
                    onClick={() => selectedIndex > 0 && onSelect(selectedIndex - 1)}
                    disabled={selectedIndex === 0}
                >&#8592;</button>
                <div className="mobile__nav-center">
                    <span className={`mobile__swipe-hint ${showHint ? 'mobile__swipe-hint--visible' : ''}`}>
                        swipe to browse
                    </span>
                    <div className={`mobile__nav-info ${showHint ? '' : 'mobile__nav-info--visible'}`}>
                        <span className="mobile__section-label">{getSectionForIndex(selectedIndex)}</span>
                        <div className="mobile__dots">{buildDots()}</div>
                    </div>
                </div>
                <button
                    className="mobile__nav-arrow"
                    onClick={() => selectedIndex < flatList.length - 1 && onSelect(selectedIndex + 1)}
                    disabled={selectedIndex === flatList.length - 1}
                >&#8594;</button>
            </div>

            <div
                className="mobile__content"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <DetailPanel key={selectedIndex} project={flatList[selectedIndex]} />
            </div>
        </div>
    );
};

export default MobileView;
