import { useRef } from "react";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/all";

import { locations } from "#constants";
import useLocationStore, { type Location } from "#store/location";
import useWindowsStore from "#store/window";

const Home = () => {
    const homeRef = useRef<HTMLElement>(null);
    const setActiveLocation = useLocationStore((state) => state.setActiveLocation);
    const openWindow = useWindowsStore((state) => state.openWindow);
    const projects = locations.work?.children ?? [];

    useGSAP(() => {
        const folders = homeRef.current?.querySelectorAll(".folder");
        if (!folders?.length) return;

        const instances = Draggable.create(folders, {
            type: "x,y",
        });

        return () => {
            instances.forEach((instance) => instance.kill());
        };
    }, { scope: homeRef });

    const openProject = (project: (typeof projects)[number]) => {
        setActiveLocation(project as Location);
        openWindow("finder");
    };

    return (
        <section id="home" ref={homeRef}>
            <ul>
                {projects.map((project) => (
                    <li
                        key={project.id}
                        className={clsx("group", "folder", project.windowPosition)}
                        onClick={() => openProject(project)}
                    >
                        <img
                            src={project.icon}
                            alt={project.name}
                        />
                        <p>{project.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Home;
