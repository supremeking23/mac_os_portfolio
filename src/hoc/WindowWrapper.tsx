import useWindowsStore from "#store/window";
import { useLayoutEffect, useRef } from "react";
import type { WindowKey } from "#types";
import type { ComponentType } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Draggable } from "gsap/all";

type WindowFocusProps = {
    onFocus?: () => void;
};

const WindowWrapper = <Props extends object>(
    Component: ComponentType<Props & WindowFocusProps>,
    windowKey: WindowKey,
): ComponentType<Props> => {
    const Wrapped = (props: Props) => {
        const { focusWindow, windows } = useWindowsStore();
        const { isOpen, isMinimized, isMaximized, zIndex } = windows[windowKey];
        const ref = useRef<HTMLElement>(null);
        const draggableRef = useRef<ReturnType<typeof Draggable.create>[number] | null>(null);
        const savedPosition = useRef<{ x: number; y: number } | null>(null);
        const isVisible = isOpen && !isMinimized;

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
                gsap.set(el, { x: 0, y: 0 });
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
                        right: "16px",
                        bottom: "96px",
                        left: "16px",
                        width: "auto",
                        height: "auto",
                        transform: "none",
                    }
                    : { zIndex }}
                className="absolute"
            >
                <Component {...props} onFocus={() => focusWindow(windowKey)} />
            </section>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;
    return Wrapped;
};

export default WindowWrapper;