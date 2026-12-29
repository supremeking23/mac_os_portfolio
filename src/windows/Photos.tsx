import { useState } from "react";
import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import { GALLERY_LOCATION } from "../data/gallery";
import type { GalleryFile, GalleryFolder, GalleryItem } from "../data/gallery";
import useWindowsStore from "#store/window";
import { assetUrl } from "#utils/assets";

const toWindowData = (item: GalleryFile) =>
    item as unknown as Record<string, unknown>;

const toViewerWindowKey = (item: GalleryFile) => {
    const slug = item.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    return `${item.fileType}file-${item.id}-${slug}`;
};

const Photos = () => {
    const openWindow = useWindowsStore((state) => state.openWindow);
    const [activeLocation, setActiveLocation] = useState<GalleryFolder | typeof GALLERY_LOCATION>(GALLERY_LOCATION);
    const [history, setHistory] = useState<Array<GalleryFolder | typeof GALLERY_LOCATION>>([]);
    const [selectedVideo, setSelectedVideo] = useState<GalleryFile | null>(null);

    const openFolder = (folder: GalleryFolder) => {
        setHistory((current) => [...current, activeLocation]);
        setActiveLocation(folder);
        setSelectedVideo(null);
    };

    const goBack = () => {
        setHistory((current) => {
            const previous = current.at(-1);
            if (previous) setActiveLocation(previous);
            else setActiveLocation(GALLERY_LOCATION);
            return current.slice(0, -1);
        });
        setSelectedVideo(null);
    };

    const openRoot = () => {
        setActiveLocation(GALLERY_LOCATION);
        setHistory([]);
        setSelectedVideo(null);
    };

    const openItem = (item: GalleryItem) => {
        if (item.kind === "folder") {
            openFolder(item);
            return;
        }

        if (item.fileType === "img") {
            openWindow(toViewerWindowKey(item), toWindowData(item));
            return;
        }

        if (item.fileType === "txt") {
            openWindow(toViewerWindowKey(item), toWindowData(item));
            return;
        }

        setSelectedVideo(item);
    };

    return (
        <>
            <div id="window-header">
                <WindowControls target="photos" />
                <h2>Photos</h2>
                <span aria-hidden="true" />
            </div>

            <div className="photos-body">
                <aside className="photos-sidebar">
                    <button type="button" onClick={openRoot}>
                        Gallery
                    </button>
                    {GALLERY_LOCATION.children
                        .filter((item): item is GalleryFolder => item.kind === "folder")
                        .map((folder) => (
                            <button
                                key={folder.id}
                                type="button"
                                onClick={() => openFolder(folder)}
                            >
                                {folder.name}
                            </button>
                        ))}
                </aside>

                <div className="photos-content">
                    <div className="photos-toolbar">
                        <button
                            type="button"
                            onClick={goBack}
                            disabled={history.length === 0}
                        >
                            Back
                        </button>
                        <h3>{activeLocation.name}</h3>
                    </div>

                    {selectedVideo && (
                        <div className="photos-video">
                            <video
                                controls
                                autoPlay
                                poster={selectedVideo.poster}
                                aria-label={selectedVideo.alt ?? selectedVideo.name}
                            >
                                <source src={selectedVideo.src} type="video/mp4" />
                                Your browser does not support HTML video playback.
                            </video>
                        </div>
                    )}

                    <ul className="photos-grid">
                        {activeLocation.children.map((item) => (
                            <li key={item.id}>
                                <button type="button" onClick={() => openItem(item)}>
                                    {item.kind === "folder" ? (
                                        <img src={assetUrl("/images/folder.png")} alt="" />
                                    ) : item.fileType === "img" ? (
                                        <img src={item.imageUrl} alt={item.alt ?? item.name} />
                                    ) : item.fileType === "video" ? (
                                        <div className="video-thumbnail">
                                            <img
                                                src={item.poster}
                                                alt=""
                                                aria-hidden="true"
                                            />
                                            <span aria-label={`Play ${item.name}`}>▶</span>
                                        </div>
                                    ) : (
                                        <img src={assetUrl("/images/txt.png")} alt="" />
                                    )}
                                    <span>{item.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
};

const PhotosWindow = WindowWrapper(Photos, "photos");
export default PhotosWindow;
