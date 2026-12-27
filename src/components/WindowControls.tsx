import useWindowsStore from "#store/window";
import type { WindowKey } from "#types";
import type { SyntheticEvent } from "react";
import { Maximize2, Minimize2, Minus, X } from "lucide-react";

const stopWindowDrag = (event: SyntheticEvent<HTMLButtonElement>) => {
    event.stopPropagation();
};

const WindowControl = ({ target }: { target: WindowKey }) => {
    const { closeWindow, minimizeWindow, toggleMaximize, windows } = useWindowsStore();
    const isMaximized = windows[target].isMaximized;

    return (
        <div id="window-controls">
            <button
                type="button"
                className="window-control close"
                aria-label="Close window"
                title="Close window"
                onPointerDown={stopWindowDrag}
                onMouseDown={stopWindowDrag}
                onTouchStart={stopWindowDrag}
                onClick={(event) => {
                    event.stopPropagation();
                    closeWindow(target);
                }}
            >
                <X size={9} strokeWidth={3} aria-hidden="true" />
            </button>
            <button
                type="button"
                className="window-control minimize"
                aria-label="Minimize window"
                title="Minimize window"
                onPointerDown={stopWindowDrag}
                onMouseDown={stopWindowDrag}
                onTouchStart={stopWindowDrag}
                onClick={(event) => {
                    event.stopPropagation();
                    minimizeWindow(target);
                }}
            >
                <Minus size={10} strokeWidth={3} aria-hidden="true" />
            </button>
            <button
                type="button"
                className="window-control maximize"
                aria-label={isMaximized ? "Restore window" : "Maximize window"}
                title={isMaximized ? "Restore window" : "Maximize window"}
                onPointerDown={stopWindowDrag}
                onMouseDown={stopWindowDrag}
                onTouchStart={stopWindowDrag}
                onClick={(event) => {
                    event.stopPropagation();
                    toggleMaximize(target);
                }}
            >
                {isMaximized
                    ? <Minimize2 size={9} strokeWidth={2.5} aria-hidden="true" />
                    : <Maximize2 size={9} strokeWidth={2.5} aria-hidden="true" />}
            </button>
        </div>
    );
};

export default WindowControl;


