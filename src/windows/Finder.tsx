import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import { locations } from "#constants";
import useLocationStore from "#store/location";
import useWindowsStore from "#store/window";
import type { Location } from "#store/location";
import clsx from "clsx";
import { Search } from "lucide-react";

interface FinderItem {
    id: number;
    name: string;
    icon: string;
    kind?: string;
    fileType?: string;
    href?: string;
    position?: string;
    children?: readonly FinderItem[];
}

const toWindowData = (item: FinderItem) =>
    item as unknown as Record<string, unknown>;

const toViewerWindowKey = (item: FinderItem) => {
    const slug = item.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    return `${item.fileType}file-${item.id}-${slug}`;
};

const Finder = () => {
    const activeLocation = useLocationStore((state) => state.activeLocation);
    const setActiveLocation = useLocationStore((state) => state.setActiveLocation);
    const openWindow = useWindowsStore((state) => state.openWindow);

    const openItem = (item: FinderItem) => {
        if (item.fileType === "pdf") {
            openWindow("resume");
            return;
        }

        if (item.kind === "folder") {
            setActiveLocation(item as Location);
            return;
        }

        if (
            (item.fileType === "fig" || item.fileType === "url") &&
            item.href
        ) {
            window.open(item.href, "_blank", "noopener,noreferrer");
            return;
        }

        if (item.fileType) {
            const windowKey = toViewerWindowKey(item);
            openWindow(windowKey, toWindowData(item));
        }
    };

    const renderList = (
        name: string,
        items: readonly FinderItem[],
        className?: string,
    ) => (
        <div className={className}>
            <h3>{name}</h3>
            <ul>
                {items.map((item) => (
                    <li
                        key={item.id}
                        className={clsx(
                            item.id === activeLocation?.id
                                ? "active"
                                : "not-active",
                        )}
                        onClick={() => setActiveLocation(item as Location)}
                    >
                        <img src={item.icon} alt={item.name} />
                        <p>{item.name}</p>
                    </li>
                ))}
            </ul>
        </div>
    );

    const children = (activeLocation?.children ?? []) as readonly FinderItem[];

    return (
        <>
            <div id="window-header">
                <WindowControls target="finder" />
                <h2>Finder</h2>
                <Search size={18} aria-hidden="true" />
            </div>

            <div className="finder-body">
                <div className="sidebar">
                    {renderList("Favorites", Object.values(locations) as readonly FinderItem[])}
                    {renderList(
                        "Work",
                        locations.work.children as readonly FinderItem[],
                        "work-list",
                    )}
                </div>

                <ul className="content">
                    {children.map((item) => (
                        <li
                            key={item.id}
                            className={item.position}
                            onClick={() => openItem(item)}
                        >
                            <img src={item.icon} alt={item.name} />
                            <p>{item.name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;
