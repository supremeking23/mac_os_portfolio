import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants";
import type { WindowKey, WindowData, WindowsMap } from "#types";

// Store state (the data portion)
interface WindowsStoreState {
    windows: WindowsMap;
    nextZIndex: number;
}

// Store actions (the methods)
interface WindowsStoreActions {
    openWindow: (windowKey: WindowKey, data?: WindowData) => void;
    closeWindow: (windowKey: WindowKey) => void;
    minimizeWindow: (windowKey: WindowKey) => void;
    restoreWindow: (windowKey: WindowKey) => void;
    toggleMaximize: (windowKey: WindowKey) => void;
    focusWindow: (windowKey: WindowKey) => void;
}

// Combined store type
type WindowsStore = WindowsStoreState & WindowsStoreActions;

const useWindowsStore = create<WindowsStore>()(
    immer((set) => ({
        // Initial state from constants
        windows: WINDOW_CONFIG as WindowsMap,
        nextZIndex: INITIAL_Z_INDEX + 1,

        // Opens a window and brings it to the front
        openWindow: (windowKey: WindowKey, data: WindowData = null) =>
            set((state) => {
                const win = state.windows[windowKey];
                // Defensive: if the windowKey is invalid, do nothing
                if (!win) return;
                win.isOpen = true;
                win.isMinimized = false;
                win.zIndex = state.nextZIndex;
                win.data = data ?? win.data;
                state.nextZIndex++;
            }),

        // Closes a window and resets its z-index
        closeWindow: (windowKey: WindowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                // Defensive: if the windowKey is invalid, do nothing
                if (!win) return;
                win.isOpen = false;
                win.isMinimized = false;
                win.isMaximized = false;
                win.zIndex = INITIAL_Z_INDEX;
                win.data = null;
            }),

        // Hides a window without closing it or clearing its data
        minimizeWindow: (windowKey: WindowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win || !win.isOpen) return;
                win.isMinimized = true;
            }),

        // Restores a minimized window and brings it to the front
        restoreWindow: (windowKey: WindowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win || !win.isOpen) return;
                win.isMinimized = false;
                win.zIndex = state.nextZIndex++;
            }),

        // Toggles maximize/restore without changing the window's open state
        toggleMaximize: (windowKey: WindowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win || !win.isOpen || win.isMinimized) return;
                win.isMaximized = !win.isMaximized;
                win.zIndex = state.nextZIndex++;
            }),

        // Brings a window to the front without changing open state
        focusWindow: (windowKey: WindowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                // Defensive: if the windowKey is invalid, do nothing
                if (!win) return;
                win.zIndex = state.nextZIndex++;
            }),
    })),
);

export default useWindowsStore;
