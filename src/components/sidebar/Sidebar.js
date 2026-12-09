import { useState } from 'react'
import './sidebar.css'
import resume from '../../img/AlanBerberov_CV.pdf'
import gitHub from '../../img/linkLogos/github.svg'
import linkedIn from '../../img/linkLogos/linkedin.svg'
import itch from '../../img/linkLogos/itch-io.svg'
import email from '../../img/linkLogos/email.svg'
import CvModal from '../detail/CvModal'

const COLLAPSED_COUNT = 2;

const Sidebar = ({ sections, flatList, selectedIndex, onSelect }) => {
    const [expandedSections, setExpandedSections] = useState({});
    const [showCv, setShowCv] = useState(false);
    let globalIndex = 0;

    const toggleSection = (name) => {
        setExpandedSections(prev => ({ ...prev, [name]: !prev[name] }));
    };

    return (
        <div className="sidebar">
            <div className="sidebar__identity">
                <h1 className="sidebar__name">ALAN BERBEROV</h1>
                <p className="sidebar__role">Game Programmer</p>
                <div className="sidebar__links">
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
                    <button className="sidebar__cv" onClick={() => setShowCv(true)}>
                        CV
                    </button>
                </div>
            </div>
            {showCv && <CvModal src={resume} onClose={() => setShowCv(false)} />}

            <div className="sidebar__list">
                {sections.map(section => {
                    const isCollapsible = section.section === "Student Projects";
                    const isExpanded = expandedSections[section.section];
                    const startIndex = globalIndex;

                    const allItems = section.items.map((item, i) => {
                        const idx = globalIndex++;
                        const isActive = idx === selectedIndex;
                        return (
                            <button
                                key={idx}
                                className={`sidebar__item ${isActive ? 'sidebar__item--active' : ''}`}
                                onClick={() => onSelect(idx)}
                            >
                                <span className="sidebar__item-title">{item.title}</span>
                                <span className="sidebar__item-meta">
                                    {item.engine}
                                    {item.studio ? ` · ${item.studio}` : ''}
                                    {item.jam ? ` · ${item.jam}` : ''}
                                    {item.semester ? ` · ${item.semester} sem` : ''}
                                </span>
                            </button>
                        );
                    });

                    const visibleItems = isCollapsible && !isExpanded
                        ? allItems.slice(0, COLLAPSED_COUNT)
                        : allItems;
                    const hiddenCount = allItems.length - COLLAPSED_COUNT;

                    return (
                        <div key={section.section}>
                            <div className="sidebar__section-label">{section.section}</div>
                            {visibleItems}
                            {isCollapsible && hiddenCount > 0 && (
                                <button
                                    className="sidebar__expand"
                                    onClick={() => toggleSection(section.section)}
                                >
                                    {isExpanded ? 'Less' : `+${hiddenCount} More`}
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Sidebar;
