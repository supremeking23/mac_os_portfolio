import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowsStore from "#store/window";
import type { ComponentType } from "react";

interface TextFileData {
    name?: string;
    subtitle?: string;
    description?: unknown;
}

const isTextFileData = (data: unknown): data is TextFileData =>
    typeof data === "object" && data !== null;

const Text = ({ windowKey }: { windowKey: string }) => {
    const data = useWindowsStore((state) => state.windows[windowKey]?.data);
    const item = isTextFileData(data) ? data : {};
    const name = typeof item.name === "string" ? item.name : "Text File";
    const subtitle =
        typeof item.subtitle === "string" ? item.subtitle : undefined;
    const description =
        Array.isArray(item.description)
            ? item.description.filter(
                  (paragraph): paragraph is string =>
                      typeof paragraph === "string",
              )
            : typeof item.description === "string"
              ? [item.description]
              : [];

    return (
        <>
            <div id="window-header">
                <WindowControls target={windowKey} />
                <h2>{name}</h2>
            </div>

            <div className="txtfile-content">
                {subtitle && <h3>{subtitle}</h3>}
                {description.length > 0 ? (
                    description.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))
                ) : (
                    <p>No text content available.</p>
                )}
            </div>
        </>
    );
};

const textWindowCache = new Map<string, ComponentType>();

export const createTextWindow = (windowKey: string): ComponentType => {
    const cached = textWindowCache.get(windowKey);
    if (cached) return cached;

    const TextWindow = WindowWrapper(
        () => <Text windowKey={windowKey} />,
        windowKey,
    );
    textWindowCache.set(windowKey, TextWindow);
    return TextWindow;
};

export default createTextWindow("txtfile");
