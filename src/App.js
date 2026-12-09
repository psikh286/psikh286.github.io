import "./styles/main.css"
import { useState, useEffect } from "react"
import Sidebar from "./components/sidebar/Sidebar"
import DetailPanel from "./components/detail/DetailPanel"
import MobileView from "./components/mobile/MobileView"
import { professional, studentProjects, gameJams } from "./helpers/ProjectList"

const allProjects = [
    { section: "Professional", items: professional },
    { section: "Game Jams", items: gameJams },
    { section: "Student Projects", items: studentProjects }
];

const flatList = allProjects.flatMap(s => s.items);

function App() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const selected = flatList[selectedIndex];

    if (isMobile) {
        return (
            <div className="app">
                <MobileView
                    sections={allProjects}
                    flatList={flatList}
                    selectedIndex={selectedIndex}
                    onSelect={setSelectedIndex}
                />
            </div>
        );
    }

    return (
        <div className="app">
            <div className="layout">
                <Sidebar
                    sections={allProjects}
                    flatList={flatList}
                    selectedIndex={selectedIndex}
                    onSelect={setSelectedIndex}
                />
                <DetailPanel key={selectedIndex} project={selected} />
            </div>
        </div>
    );
}

export default App;
