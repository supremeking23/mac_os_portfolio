import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations } from "#constants";

export interface Location {
    id: number;
    name: string;
    icon: string;
    kind: string;
    type?: string;
    position?: string;
    windowPosition?: string;
    children?: Location[];
    [key: string]: unknown;
}

interface LocationStoreState {
    activeLocation: Location | null;
}

interface LocationStoreActions {
    setActiveLocation: (location: Location | undefined) => void;
    resetActiveLocation: () => void;
}

type LocationStore = LocationStoreState & LocationStoreActions;

const DEFAULT_LOCATION = locations.work;

const useLocationStore = create<LocationStore>()(
    immer((set) => ({
        activeLocation: DEFAULT_LOCATION,

        setActiveLocation: (location: Location | undefined) =>
            set((state) => {
                if (location === undefined) return;
                state.activeLocation = location;
            }),

        resetActiveLocation: () =>
            set((state) => {
                state.activeLocation = DEFAULT_LOCATION;
            }),
    })),
);

export default useLocationStore;
