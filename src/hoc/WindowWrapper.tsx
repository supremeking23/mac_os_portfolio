import useWindowsStore from "#store/window";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { ComponentType, MouseEvent as ReactMouseEvent } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Draggable } from "gsap/all";

type WindowFocusProps = {
    onFocus?: () => void;
};

const WindowWrapper = <Props extends object>(
    Component: ComponentType<Props & WindowFocusProps>,
    windowKey: string,
): ComponentType<Props> => {
    const Wrapped = (props: Props) => {
        const { focusWindow, windows } = useWindowsStore();
        const windowState = windows[windowKey] ?? {
            isOpen: false,
            isMinimized: false,
            isMaximized: false,
            zIndex: 1000,
        };
        const { isOpen, isMinimized, isMaximized, zIndex } = windowState;
        const ref = useRef<HTMLElement>(null);
        const draggableRef = useRef<ReturnType<typeof Draggable.create>[number] | null>(null);
        const savedPosition = useRef<{ x: number; y: number } | null>(null);
        const resizeCleanup = useRef<(() => void) | null>(null);
        const isVisible = isOpen && !isMinimized;

        const startResize =
            (direction: "right" | "bottom" | "corner") =>
            (event: ReactMouseEvent<HTMLDivElement>) => {
                if (isMaximized) return;

                event.preventDefault();
                event.stopPropagation();
                focusWindow(windowKey);

                const el = ref.current;
                if (!el) return;

                const rect = el.getBoundingClientRect();
                const startX = event.clientX;
                const startY = event.clientY;
                const startWidth = rect.width;
                const startHeight = rect.height;
                const minWidth = 320;
                const minHeight = 256;

                const handleMouseMove = (moveEvent: MouseEvent) => {
                    if (direction === "right" || direction === "corner") {
                        const width = Math.min(
                            window.innerWidth - 32,
                            Math.max(minWidth, startWidth + moveEvent.clientX - startX),
                        );
                        el.style.width = `${width}px`;
                    }

                    if (direction === "bottom" || direction === "corner") {
                        const height = Math.min(
                            window.innerHeight - 96,
                            Math.max(minHeight, startHeight + moveEvent.clientY - startY),
                        );
                        el.style.height = `${height}px`;
                    }
                };

                const handleMouseUp = () => {
                    window.removeEventListener("mousemove", handleMouseMove);
                    window.removeEventListener("mouseup", handleMouseUp);
                    document.body.style.cursor = "";
                    document.body.style.userSelect = "";
                    resizeCleanup.current = null;
                };

                document.body.style.cursor =
                    direction === "right"
                        ? "ew-resize"
                        : direction === "bottom"
                          ? "ns-resize"
                          : "nwse-resize";
                document.body.style.userSelect = "none";
                window.addEventListener("mousemove", handleMouseMove);
                window.addEventListener("mouseup", handleMouseUp);
                resizeCleanup.current = handleMouseUp;
            };

        useEffect(() => () => {
            resizeCleanup.current?.();
        }, []);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen || isMinimized) return;

            el.style.display = "block";

            gsap.fromTo(
                el,
                { scale: 0.8, opacity: 0, y: 40 },
                { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
            );

        }, [isOpen, isMinimized]);

        useGSAP(() => {
            const el = ref.current;
            if (!el) return;

            const header = el.querySelector<HTMLElement>("#window-header");
            const [instance] = Draggable.create(el, {
                trigger: header ?? el,
                dragClickables: false,
                onPress: () => focusWindow(windowKey),
            });
            draggableRef.current = instance;
            return () => {
                instance.kill();
                draggableRef.current = null;
            };
        }, []);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;
            el.style.display = isVisible ? "block" : "none";
        }, [isVisible]);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;

            const draggable = draggableRef.current;
            if (isMaximized) {
                if (!savedPosition.current) {
                    savedPosition.current = {
                        x: draggable?.x ?? 0,
                        y: draggable?.y ?? 0,
                    };
                }
                draggable?.disable();
                gsap.set(el, { x: 0, y: 0, scale: 1, overwrite: true });
                el.style.transform = "none";
                return;
            }

            const position = savedPosition.current;
            if (!position) return;

            gsap.set(el, position);
            if (draggable) {
                draggable.enable();
                draggable.update();
            }
            savedPosition.current = null;
        }, [isMaximized]);

        return (
            <section
                id={windowKey}
                ref={ref}
                aria-hidden={!isVisible}
                inert={!isVisible}
                style={isMaximized
                    ? {
                        zIndex,
                        position: "fixed",
                        top: "48px",
                        left: "16px",
                        right: "auto",
                        bottom: "auto",
                        width: "calc(100vw - 32px)",
                        height: "calc(100dvh - 144px)",
                        transform: "none",
                    }
                    : { zIndex }}
                className={[
                    "absolute",
                    isMaximized ? "maximized" : "",
                    windowKey.startsWith("txtfile-") ? "txtfile-window" : "",
                    windowKey.startsWith("imgfile-") ? "imgfile-window" : "",
                ].filter(Boolean).join(" ")}
            >
                <Component {...props} onFocus={() => focusWindow(windowKey)} />
                {(windowKey === "txtfile"
                    || windowKey.startsWith("txtfile-")
                    || windowKey === "imgfile"
                    || windowKey.startsWith("imgfile-")) && !isMaximized && (
                    <>
                        <div
                            className="window-resize-handle window-resize-right"
                            aria-hidden="true"
                            onMouseDownCapture={startResize("right")}
                        />
                        <div
                            className="window-resize-handle window-resize-bottom"
                            aria-hidden="true"
                            onMouseDownCapture={startResize("bottom")}
                        />
                        <div
                            className="window-resize-handle window-resize-corner"
                            aria-hidden="true"
                            onMouseDownCapture={startResize("corner")}
                        />
                    </>
                )}
            </section>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;
    return Wrapped;
};

export default WindowWrapper;