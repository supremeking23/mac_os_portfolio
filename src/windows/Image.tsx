import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowsStore from "#store/window";
import type { ComponentType } from "react";

interface ImageFileData {
    name?: string;
    imageUrl?: unknown;
}

const isImageFileData = (data: unknown): data is ImageFileData =>
    typeof data === "object" && data !== null;

const Image = ({ windowKey }: { windowKey: string }) => {
    const data = useWindowsStore((state) => state.windows[windowKey]?.data);
    const item = isImageFileData(data) ? data : {};
    const name = typeof item.name === "string" ? item.name : "Image File";
    const imageUrl =
        typeof item.imageUrl === "string" && item.imageUrl
            ? item.imageUrl
            : null;

    return (
        <>
            <div id="window-header">
                <WindowControls target={windowKey} />
                <p>{name}</p>
            </div>

            <div className="preview">
                {imageUrl ? (
                    <img src={imageUrl} alt={name} />
                ) : (
                    <p>No image available.</p>
                )}
            </div>
        </>
    );
};

const imageWindowCache = new Map<string, ComponentType>();

export const createImageWindow = (windowKey: string): ComponentType => {
    const cached = imageWindowCache.get(windowKey);
    if (cached) return cached;

    const ImageWindow = WindowWrapper(
        () => <Image windowKey={windowKey} />,
        windowKey,
    );
    imageWindowCache.set(windowKey, ImageWindow);
    return ImageWindow;
};

export default createImageWindow("imgfile");
