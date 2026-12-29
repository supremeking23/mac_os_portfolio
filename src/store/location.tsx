import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations } from "#constants";

export type Location =
    | (typeof locations)[keyof typeof locations]
    | (typeof locations.work.children)[number];

interface LocationStoreState {
    activeLocation: Location | null;
}

interface LocationStoreActions {
    setActiveLocation: (location?: Location | null) => void;
    resetActiveLocation: () => void;
}

type LocationStore = LocationStoreState & LocationStoreActions;

const DEFAULT_LOCATION = locations.work;

const useLocationStore = create<LocationStore>()(
    immer((set) => ({
        activeLocation: DEFAULT_LOCATION,

        setActiveLocation: (location: Location | null = null) =>
            set((state) => {
                state.activeLocation = location;
            }),

        resetActiveLocation: () =>
            set((state) => {
                state.activeLocation = DEFAULT_LOCATION;
            }),
    })),
);

export default useLocationStore;
