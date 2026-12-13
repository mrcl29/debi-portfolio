import {
    type ArchiveAspectRatio,
    type ArchiveItem,
    type ArchiveTag,
} from "@/constants/archive";

export const ARCHIVE_LAYOUT_ALL_KEY = "all" as const;
export type ArchiveLayoutKey = typeof ARCHIVE_LAYOUT_ALL_KEY | ArchiveTag;

interface AspectRatioSpec {
    numericRatio: number;
    tailwindClass: string;
}

const ASPECT_RATIO_SPECS: Record<ArchiveAspectRatio, AspectRatioSpec> = {
    "16:9": {
        numericRatio: 16 / 9,
        tailwindClass: "aspect-video",
    },
    "3:2": {
        numericRatio: 3 / 2,
        tailwindClass: "aspect-3/2",
    },
    "1:1": {
        numericRatio: 1,
        tailwindClass: "aspect-square",
    },
    "4:5": {
        numericRatio: 4 / 5,
        tailwindClass: "aspect-4/5",
    },
};

export interface PackedPlacement {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    imageHeight: number;
    leftPct: number;
    topPct: number;
    widthPct: number;
}

export interface ArchivePackedLayout {
    key: ArchiveLayoutKey;
    canvasWidth: number;
    canvasHeight: number;
    aspectRatio: number;
    fillRatio: number;
    itemCount: number;
    seed: number;
    placements: PackedPlacement[];
}

export type ArchiveLayoutsMap = Record<ArchiveLayoutKey, ArchivePackedLayout>;

export interface ArchiveTagSummary {
    key: ArchiveLayoutKey;
    count: number;
}

export interface ArchiveAnalysis {
    totalCount: number;
    tags: ArchiveTag[];
    countsByTag: Record<ArchiveTag, number>;
    filters: ArchiveTagSummary[];
}

export interface ArchiveBuildBundle {
    analysis: ArchiveAnalysis;
    layouts: ArchiveLayoutsMap;
}

export interface ArchivePackOptions {
    canvasWidth?: number;
    gap?: number;
    captionHeight?: number;
    trials?: number;
    seed?: number;
}

interface Rect {
    x: number;
    y: number;
    width: number;
    height: number;
}

interface SizedArchiveItem {
    id: string;
    width: number;
    imageHeight: number;
    height: number;
}

const DEFAULT_CANVAS_WIDTH = 1200;
const DEFAULT_GAP = 24;
const DEFAULT_CAPTION_HEIGHT = 44;
const DEFAULT_TRIALS = 60;
const MAX_STRIP_HEIGHT = 1_000_000;

function mulberry32(seed: number): () => number {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function rectsIntersect(a: Rect, b: Rect): boolean {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function isContainedIn(inner: Rect, outer: Rect): boolean {
    return (
        inner.x >= outer.x &&
        inner.y >= outer.y &&
        inner.x + inner.width <= outer.x + outer.width &&
        inner.y + inner.height <= outer.y + outer.height
    );
}

function pruneContainedRects(rects: Rect[]): Rect[] {
    return rects.filter((candidate, index) => {
        for (let otherIndex = 0; otherIndex < rects.length; otherIndex++) {
            if (otherIndex === index) continue;
            const other = rects[otherIndex];
            if (isContainedIn(candidate, other)) {
                if (
                    candidate.width === other.width &&
                    candidate.height === other.height &&
                    candidate.x === other.x &&
                    candidate.y === other.y
                ) {
                    if (otherIndex < index) return false;
                    continue;
                }
                return false;
            }
        }
        return true;
    });
}

function splitFreeRects(freeRects: Rect[], placed: Rect): Rect[] {
    const nextRects: Rect[] = [];

    for (const rect of freeRects) {
        if (!rectsIntersect(rect, placed)) {
            nextRects.push(rect);
            continue;
        }

        if (placed.x > rect.x) {
            nextRects.push({
                x: rect.x,
                y: rect.y,
                width: placed.x - rect.x,
                height: rect.height,
            });
        }
        if (placed.x + placed.width < rect.x + rect.width) {
            nextRects.push({
                x: placed.x + placed.width,
                y: rect.y,
                width: rect.x + rect.width - (placed.x + placed.width),
                height: rect.height,
            });
        }
        if (placed.y > rect.y) {
            nextRects.push({
                x: rect.x,
                y: rect.y,
                width: rect.width,
                height: placed.y - rect.y,
            });
        }
        if (placed.y + placed.height < rect.y + rect.height) {
            nextRects.push({
                x: rect.x,
                y: placed.y + placed.height,
                width: rect.width,
                height: rect.y + rect.height - (placed.y + placed.height),
            });
        }
    }

    return pruneContainedRects(
        nextRects.filter((rect) => rect.width > 0 && rect.height > 0),
    );
}

function measureItem(
    item: ArchiveItem,
    canvasWidth: number,
    captionHeight: number,
): SizedArchiveItem {
    const spec = ASPECT_RATIO_SPECS[item.aspectRatio];
    const rawWidth = Math.round(item.baseWidth);
    const width = Math.max(1, Math.min(rawWidth, canvasWidth));
    const imageHeight = Math.round(width / spec.numericRatio);

    return {
        id: item.id,
        width,
        imageHeight,
        height: imageHeight + captionHeight,
    };
}

function roundPct(value: number): number {
    return Number(value.toFixed(4));
}

function packOrder(
    items: readonly SizedArchiveItem[],
    key: ArchiveLayoutKey,
    seed: number,
    canvasWidth: number,
    gap: number,
): ArchivePackedLayout {
    if (items.length === 0) {
        return {
            key,
            canvasWidth,
            canvasHeight: 0,
            aspectRatio: 1,
            fillRatio: 1,
            itemCount: 0,
            seed,
            placements: [],
        };
    }

    // Adding `gap` on the right edge lets every item reserve trailing gutter without blocking edge placement.
    let freeRects: Rect[] = [
        { x: 0, y: 0, width: canvasWidth + gap, height: MAX_STRIP_HEIGHT },
    ];
    const rawPlacements: Array<
        Omit<PackedPlacement, "leftPct" | "topPct" | "widthPct">
    > = [];
    let maxBottom = 0;
    let totalItemArea = 0;

    for (const item of items) {
        const boxWidth = item.width + gap;
        const boxHeight = item.height + gap;

        let bestRect: Rect | null = null;
        for (const rect of freeRects) {
            if (rect.width < boxWidth || rect.height < boxHeight) continue;
            if (
                bestRect === null ||
                rect.y < bestRect.y ||
                (rect.y === bestRect.y && rect.x < bestRect.x)
            ) {
                bestRect = rect;
            }
        }

        if (bestRect === null) {
            bestRect = {
                x: 0,
                y: maxBottom + gap,
                width: boxWidth,
                height: boxHeight,
            };
        }

        const placedBox: Rect = {
            x: bestRect.x,
            y: bestRect.y,
            width: boxWidth,
            height: boxHeight,
        };

        rawPlacements.push({
            id: item.id,
            x: placedBox.x,
            y: placedBox.y,
            width: item.width,
            height: item.height,
            imageHeight: item.imageHeight,
        });

        maxBottom = Math.max(maxBottom, placedBox.y + item.height);
        totalItemArea += item.width * item.height;
        freeRects = splitFreeRects(freeRects, placedBox);
    }

    const canvasHeight = maxBottom;
    const aspectRatio =
        canvasHeight > 0 ? Number((canvasWidth / canvasHeight).toFixed(4)) : 1;
    const fillRatio =
        canvasHeight > 0
            ? Number((totalItemArea / (canvasWidth * canvasHeight)).toFixed(4))
            : 1;

    const placements: PackedPlacement[] = rawPlacements.map((placement) => ({
        ...placement,
        leftPct: roundPct((placement.x / canvasWidth) * 100),
        topPct:
            canvasHeight > 0 ? roundPct((placement.y / canvasHeight) * 100) : 0,
        widthPct: roundPct((placement.width / canvasWidth) * 100),
    }));

    return {
        key,
        canvasWidth,
        canvasHeight,
        aspectRatio,
        fillRatio,
        itemCount: items.length,
        seed,
        placements,
    };
}

export function getAspectRatioClass(aspectRatio: ArchiveAspectRatio): string {
    return ASPECT_RATIO_SPECS[aspectRatio].tailwindClass;
}

export function packArchiveItems(
    items: readonly ArchiveItem[],
    key: ArchiveLayoutKey = ARCHIVE_LAYOUT_ALL_KEY,
    options: ArchivePackOptions = {},
): ArchivePackedLayout {
    const canvasWidth = options.canvasWidth ?? DEFAULT_CANVAS_WIDTH;
    const gap = options.gap ?? DEFAULT_GAP;
    const captionHeight = options.captionHeight ?? DEFAULT_CAPTION_HEIGHT;
    const trials = Math.max(1, options.trials ?? DEFAULT_TRIALS);
    const seed = options.seed ?? Math.floor(Math.random() * 0xffffffff);

    const sizedItems = items.map((item) =>
        measureItem(item, canvasWidth, captionHeight),
    );

    if (sizedItems.length <= 1) {
        return packOrder(sizedItems, key, seed, canvasWidth, gap);
    }

    const rng = mulberry32(seed);
    const candidates: ArchivePackedLayout[] = [];

    for (let trial = 0; trial < trials; trial++) {
        const permuted = shuffleWithRng(sizedItems, rng);
        candidates.push(packOrder(permuted, key, seed, canvasWidth, gap));
    }

    candidates.sort((a, b) => a.canvasHeight - b.canvasHeight);
    const shortlistSize = Math.min(3, candidates.length);
    const chosenIndex = Math.floor(rng() * shortlistSize);

    return candidates[chosenIndex];
}

export function analyzeArchiveItems(
    items: readonly ArchiveItem[],
): ArchiveAnalysis {
    const tags: ArchiveTag[] = [];
    const countsByTag: Record<ArchiveTag, number> = {};

    for (const item of items) {
        if (!(item.tag in countsByTag)) {
            tags.push(item.tag);
            countsByTag[item.tag] = 0;
        }
        countsByTag[item.tag] += 1;
    }

    const filters: ArchiveTagSummary[] = [
        { key: ARCHIVE_LAYOUT_ALL_KEY, count: items.length },
        ...tags.map((tag) => ({
            key: tag,
            count: countsByTag[tag],
        })),
    ];

    return {
        totalCount: items.length,
        tags,
        countsByTag,
        filters,
    };
}

export function buildArchiveLayouts(
    items: readonly ArchiveItem[],
    tags?: readonly ArchiveTag[],
    options: ArchivePackOptions = {},
): ArchiveLayoutsMap {
    const resolvedTags = tags ?? analyzeArchiveItems(items).tags;
    const baseSeed = options.seed ?? Math.floor(Math.random() * 0xffffffff);
    const layouts = {
        [ARCHIVE_LAYOUT_ALL_KEY]: packArchiveItems(
            items,
            ARCHIVE_LAYOUT_ALL_KEY,
            {
                ...options,
                seed: baseSeed,
            },
        ),
    } as ArchiveLayoutsMap;

    resolvedTags.forEach((tag, index) => {
        const tagItems = items.filter((item) => item.tag === tag);
        const tagSeed = (baseSeed + Math.imul(index + 1, 0x9e3779b1)) >>> 0;
        layouts[tag] = packArchiveItems(tagItems, tag, {
            ...options,
            seed: tagSeed,
        });
    });

    return layouts;
}

export function buildArchiveBundle(
    items: readonly ArchiveItem[],
    options: ArchivePackOptions = {},
): ArchiveBuildBundle {
    const analysis = analyzeArchiveItems(items);
    const layouts = buildArchiveLayouts(items, analysis.tags, options);
    return { analysis, layouts };
}

let cachedItemsRef: readonly ArchiveItem[] | null = null;
let cachedBundle: ArchiveBuildBundle | null = null;

/**
 * Generates and memoizes per-build tag analysis and layouts across locales
 * so /es/, /en/, and /cat/ share one consistent randomized distribution per build run.
 */
export function getBuildArchiveBundle(
    items: readonly ArchiveItem[],
): ArchiveBuildBundle {
    if (cachedItemsRef === items && cachedBundle !== null) {
        return cachedBundle;
    }

    cachedItemsRef = items;
    cachedBundle = buildArchiveBundle(items);
    return cachedBundle;
}

export function getBuildArchiveLayouts(
    items: readonly ArchiveItem[],
): ArchiveLayoutsMap {
    return getBuildArchiveBundle(items).layouts;
}
