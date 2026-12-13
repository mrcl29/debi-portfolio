import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { archiveItems } from "@/constants/archive";
import {
    ARCHIVE_LAYOUT_ALL_KEY,
    getAspectRatioClass,
    getBuildArchiveBundle,
} from "@/utils/archivePacker";

describe("archivePacker", () => {
    it("maps aspect ratios to expected Tailwind classes", () => {
        assert.equal(getAspectRatioClass("16:9"), "aspect-video");
        assert.equal(getAspectRatioClass("3:2"), "aspect-3/2");
        assert.equal(getAspectRatioClass("1:1"), "aspect-square");
        assert.equal(getAspectRatioClass("4:5"), "aspect-4/5");
    });

    it("builds valid non-overflowing layouts for all items and each tag", () => {
        const bundle = getBuildArchiveBundle(archiveItems);
        const { analysis, layouts } = bundle;

        assert.equal(analysis.totalCount, archiveItems.length);
        assert.ok(layouts[ARCHIVE_LAYOUT_ALL_KEY]);
        assert.equal(
            layouts[ARCHIVE_LAYOUT_ALL_KEY].placements.length,
            archiveItems.length,
        );

        const allFilter = analysis.filters.find(
            (filter) => filter.key === ARCHIVE_LAYOUT_ALL_KEY,
        );
        assert.ok(allFilter);
        assert.equal(allFilter.count, archiveItems.length);

        for (const filter of analysis.filters) {
            const layout = layouts[filter.key];
            assert.ok(layout, `Missing layout for filter ${filter.key}`);
            assert.equal(
                layout.placements.length,
                filter.count,
                `Placement count mismatch for filter ${filter.key}`,
            );

            for (const placement of layout.placements) {
                assert.ok(Number.isFinite(placement.leftPct));
                assert.ok(Number.isFinite(placement.topPct));
                assert.ok(Number.isFinite(placement.widthPct));
                assert.ok(Number.isFinite(placement.width));
                assert.ok(Number.isFinite(placement.height));
                assert.ok(placement.leftPct >= 0);
                assert.ok(placement.topPct >= 0);
                assert.ok(placement.widthPct > 0);
                assert.ok(placement.width > 0);
                assert.ok(placement.height > 0);
                assert.ok(
                    placement.leftPct + placement.widthPct <= 100.01,
                    `Placement ${placement.id} overflows horizontally`,
                );
            }
        }
    });

    it("generates deterministic layouts across repeated invocations", () => {
        const firstRun = getBuildArchiveBundle(archiveItems);
        const secondRun = getBuildArchiveBundle(archiveItems);
        assert.deepEqual(firstRun, secondRun);
    });
});
