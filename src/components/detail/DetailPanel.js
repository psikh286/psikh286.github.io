import './detail.css'
import ImageGallery from '../gallery/ImageGallery'

const DetailPanel = ({ project }) => {
    if (!project) return null;

    return (
        <div className="detail">
            <ImageGallery images={project.images} />

            <div className="detail__content">
                <h2 className="detail__title">{project.title}</h2>

                {project.studio && (
                    <p className="detail__studio">{project.studio}</p>
                )}
                {project.jam && (
                    <p className="detail__studio">{project.jam}</p>
                )}
                {project.semester && (
                    <p className="detail__studio">{project.semester} semester</p>
                )}

                <div className="detail__tags">
                    <span className="tag tag--engine">{project.engine}</span>
                    <span className="tag tag--lang">{project.lang}</span>
                    {project.period && <span className="tag">{project.period}</span>}
                    {project.duration && <span className="tag">{project.duration}</span>}
                    {project.teamSize && <span className="tag">{project.teamSize === 1 ? 'Solo' : `Team of ${project.teamSize}`}</span>}
                </div>

                <p className="detail__description">{project.description}</p>

                {project.contributions.length > 0 && (
                    <>
                        <div className="detail__section-label">Contributions</div>
                        <div className="detail__contributions">
                            {project.contributions.map((c, i) => (
                                <span key={i} className="contribution">{c}</span>
                            ))}
                        </div>
                    </>
                )}

                {Object.keys(project.links).length > 0 && (
                    <div className="detail__links">
                        {project.links.wishlist && (
                            <a href={project.links.wishlist} target="_blank" rel="noreferrer" className="detail__link detail__link--primary">
                                wishlist
                            </a>
                        )}
                        {project.links.play && (
                            <a href={project.links.play} target="_blank" rel="noreferrer" className="detail__link detail__link--primary">
                                play
                            </a>
                        )}
                        {project.links.itch && (
                            <a href={project.links.itch} target="_blank" rel="noreferrer" className="detail__link detail__link--primary">
                                itch.io
                            </a>
                        )}
                        {project.links.gitHub && (
                            <a href={project.links.gitHub} target="_blank" rel="noreferrer" className="detail__link">
                                github
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DetailPanel;
