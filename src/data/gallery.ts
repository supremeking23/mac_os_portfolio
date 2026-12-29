import { assetUrl } from "#utils/assets";

export interface GalleryAttribution {
    provider: "Unsplash" | "Pexels" | "MDN";
    sourceUrl: string;
    licenseUrl: string;
    author?: string;
}

export interface GalleryFile {
    id: number;
    name: string;
    icon: string;
    kind: "file";
    fileType: "img" | "video" | "txt";
    position: string;
    imageUrl?: string;
    alt?: string;
    src?: string;
    poster?: string;
    subtitle?: string;
    description?: string[];
    attribution: GalleryAttribution;
}

export interface GalleryFolder {
    id: number;
    name: string;
    icon: string;
    kind: "folder";
    type: "gallery";
    position: string;
    children: GalleryItem[];
}

export type GalleryItem = GalleryFolder | GalleryFile;

export interface GalleryLocation {
    id: number;
    type: "gallery";
    name: string;
    icon: string;
    kind: "folder";
    children: GalleryItem[];
}

const UNSPLASH_LICENSE = "https://unsplash.com/license";
const PEXELS_LICENSE = "https://www.pexels.com/license/";

const GALLERY_LOCATION_DATA: GalleryLocation = {
    id: 8,
    type: "gallery",
    name: "Gallery",
    icon: "/images/photos.png",
    kind: "folder",
    children: [
        {
            id: 101,
            name: "laptop.jpg",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "/images/gallery/laptop.jpg",
            alt: "Generic stock photograph of a laptop workspace",
            attribution: {
                provider: "Unsplash",
                sourceUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174",
                licenseUrl: UNSPLASH_LICENSE,
            },
        },
        {
            id: 102,
            name: "workspace.jpg",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "/images/gallery/workspace.jpg",
            alt: "Generic stock photograph of a tidy desk workspace",
            attribution: {
                provider: "Unsplash",
                sourceUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
                licenseUrl: UNSPLASH_LICENSE,
            },
        },
        {
            id: 103,
            name: "cafe.jpg",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 left-80",
            imageUrl: "/images/gallery/cafe.jpg",
            alt: "Generic stock photograph of a cafe scene",
            attribution: {
                provider: "Unsplash",
                sourceUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
                licenseUrl: UNSPLASH_LICENSE,
            },
        },
        {
            id: 104,
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitle: "Temporary Gallery Placeholders",
            description: [
                "These are generic, royalty-free stock lifestyle images used only as temporary Gallery placeholders.",
                "The people and scenes in these photographs do not depict the portfolio owner or the owner's real experiences.",
                "They should be replaced with the owner's own licensed photos, videos, and designs when available.",
            ],
            attribution: {
                provider: "Unsplash",
                sourceUrl: UNSPLASH_LICENSE,
                licenseUrl: UNSPLASH_LICENSE,
            },
        },
        {
            id: 200,
            name: "Travel",
            icon: "/images/folder.png",
            kind: "folder",
            type: "gallery",
            position: "top-10 right-24",
            children: [
                {
                    id: 201,
                    name: "resort-escape",
                    icon: "/images/folder.png",
                    kind: "folder",
                    type: "gallery",
                    position: "top-10 left-24",
                    children: [
                        {
                            id: 210,
                            name: "resort-escape.txt",
                            icon: "/images/txt.png",
                            kind: "file",
                            fileType: "txt",
                            position: "top-5 left-10",
                            subtitle: "Resort Escape - Demo Album",
                            description: [
                                "This is a placeholder travel album featuring generic resort and tropical stock media.",
                                "No real resort visit, trip date, hotel name, or personal travel story is represented.",
                                "Replace these demo assets with the owner's own travel media and accurate descriptions later.",
                            ],
                            attribution: {
                                provider: "Unsplash",
                                sourceUrl: UNSPLASH_LICENSE,
                                licenseUrl: UNSPLASH_LICENSE,
                            },
                        },
                        {
                            id: 211,
                            name: "resort-pool.jpg",
                            icon: "/images/image.png",
                            kind: "file",
                            fileType: "img",
                            position: "top-24 left-5",
                            imageUrl: "/images/gallery/resort-pool.jpg",
                            alt: "Generic stock resort pool with palm trees",
                            attribution: {
                                provider: "Unsplash",
                                sourceUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
                                licenseUrl: UNSPLASH_LICENSE,
                            },
                        },
                        {
                            id: 212,
                            name: "tropical-beach.jpg",
                            icon: "/images/image.png",
                            kind: "file",
                            fileType: "img",
                            position: "top-24 right-5",
                            imageUrl: "/images/gallery/tropical-beach.jpg",
                            alt: "Generic stock tropical beach and clear sea",
                            attribution: {
                                provider: "Unsplash",
                                sourceUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
                                licenseUrl: UNSPLASH_LICENSE,
                            },
                        },
                        {
                            id: 213,
                            name: "resort-room.jpg",
                            icon: "/images/image.png",
                            kind: "file",
                            fileType: "img",
                            position: "top-52 left-28",
                            imageUrl: "/images/gallery/resort-room.jpg",
                            alt: "Generic stock resort room interior",
                            attribution: {
                                provider: "Unsplash",
                                sourceUrl: "https://images.unsplash.com/photo-1564501049412-61c2a3083791",
                                licenseUrl: UNSPLASH_LICENSE,
                            },
                        },
                        {
                            id: 214,
                            name: "resort-bloom.mp4",
                            icon: "/images/image.png",
                            kind: "file",
                            fileType: "video",
                            position: "bottom-5 right-10",
                            src: "/videos/gallery/resort-bloom.mp4",
                            poster: "/images/gallery/tropical-beach.jpg",
                            alt: "Short botanical flower clip used as a resort-themed video placeholder",
                            attribution: {
                                provider: "MDN",
                                sourceUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
                                licenseUrl: "https://github.com/mdn/interactive-examples/blob/main/LICENSE",
                            },
                        },
                    ],
                },
            ],
        },
        {
            id: 300,
            name: "Fandom",
            icon: "/images/folder.png",
            kind: "folder",
            type: "gallery",
            position: "top-52 right-24",
            children: [
                {
                    id: 301,
                    name: "Avengers: Doomsday",
                    icon: "/images/folder.png",
                    kind: "folder",
                    type: "gallery",
                    position: "top-10 right-24",
                    children: [
                        {
                            id: 310,
                            name: "avengers-doomsday.txt",
                            icon: "/images/txt.png",
                            kind: "file",
                            fileType: "txt",
                            position: "top-5 left-10",
                            subtitle: "Unofficial Fan Moodboard",
                            description: [
                                "This is an unofficial fan-made moodboard inspired by a cinematic science-fiction mood.",
                                "It uses only generic stock media and contains no official artwork, footage, logos, character imagery, actor likenesses, or film promotion.",
                                "This collection is not affiliated with Marvel or the rights holders for Avengers: Doomsday.",
                            ],
                            attribution: {
                                provider: "Unsplash",
                                sourceUrl: UNSPLASH_LICENSE,
                                licenseUrl: UNSPLASH_LICENSE,
                            },
                        },
                        {
                            id: 311,
                            name: "cosmic-sky.jpg",
                            icon: "/images/image.png",
                            kind: "file",
                            fileType: "img",
                            position: "top-24 left-5",
                            imageUrl: "/images/gallery/cosmic-sky.jpg",
                            alt: "Generic stock night sky with stars",
                            attribution: {
                                provider: "Unsplash",
                                sourceUrl: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986",
                                licenseUrl: UNSPLASH_LICENSE,
                            },
                        },
                        {
                            id: 312,
                            name: "dramatic-city.jpg",
                            icon: "/images/image.png",
                            kind: "file",
                            fileType: "img",
                            position: "top-24 right-5",
                            imageUrl: "/images/gallery/dramatic-city.jpg",
                            alt: "Generic stock city skyline at night",
                            attribution: {
                                provider: "Unsplash",
                                sourceUrl: "https://images.unsplash.com/photo-1519608487953-e999c86e7455",
                                licenseUrl: UNSPLASH_LICENSE,
                            },
                        },
                        {
                            id: 313,
                            name: "futuristic-architecture.jpg",
                            icon: "/images/image.png",
                            kind: "file",
                            fileType: "img",
                            position: "top-52 left-28",
                            imageUrl: "/images/gallery/futuristic-architecture.jpg",
                            alt: "Generic stock modern geometric architecture",
                            attribution: {
                                provider: "Unsplash",
                                sourceUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742",
                                licenseUrl: UNSPLASH_LICENSE,
                            },
                        },
                        {
                            id: 314,
                            name: "cosmic-motion.mp4",
                            icon: "/images/image.png",
                            kind: "file",
                            fileType: "video",
                            position: "bottom-5 right-10",
                            src: "/videos/gallery/cosmic-motion.mp4",
                            poster: "/images/gallery/cosmic-sky.jpg",
                            alt: "Short stock motion clip used as a science-fiction mood placeholder",
                            attribution: {
                                provider: "Pexels",
                                sourceUrl: "https://videos.pexels.com/video-files/3129957/3129957-hd_1280_720_25fps.mp4",
                                licenseUrl: PEXELS_LICENSE,
                            },
                        },
                    ],
                },
            ],
        },
    ],
};

const withAssetBase = <T,>(value: T): T => {
    if (typeof value === "string") {
        return (value.startsWith("/") ? assetUrl(value) : value) as T;
    }
    if (Array.isArray(value)) {
        return value.map((item) => withAssetBase(item)) as T;
    }
    if (value && typeof value === "object") {
        return Object.fromEntries(
            Object.entries(value).map(([key, item]) => [key, withAssetBase(item)]),
        ) as T;
    }
    return value;
};

export const GALLERY_LOCATION = withAssetBase(GALLERY_LOCATION_DATA);
