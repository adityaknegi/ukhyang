"use client";

import { useMemo, useState } from "react";
import { EmptyState, PhotoTile } from "./cards";

export type GalleryPhoto = {
  id: number;
  url: string;
  caption: string;
  village: string;
  year: number | null;
  credit: string;
  sourceUrl: string;
};

const selectClass =
  "rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-pine focus:outline-none";

export function GalleryGrid({
  photos,
  labels,
}: {
  photos: GalleryPhoto[];
  labels: { allVillages: string; allYears: string; empty: string; credit: string };
}) {
  const [village, setVillage] = useState("");
  const [year, setYear] = useState("");

  const villages = useMemo(
    () => [...new Set(photos.map((p) => p.village).filter(Boolean))].sort(),
    [photos],
  );
  const years = useMemo(
    () =>
      [...new Set(photos.map((p) => p.year).filter((y): y is number => y !== null))].sort(
        (a, b) => b - a,
      ),
    [photos],
  );

  const shown = photos.filter(
    (p) => (!village || p.village === village) && (!year || String(p.year) === year),
  );

  return (
    <>
      {(villages.length > 0 || years.length > 0) && (
        <div className="mb-6 flex flex-wrap gap-3">
          {villages.length > 0 && (
            <select
              aria-label={labels.allVillages}
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className={selectClass}
            >
              <option value="">{labels.allVillages}</option>
              {villages.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          )}
          {years.length > 0 && (
            <select
              aria-label={labels.allYears}
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={selectClass}
            >
              <option value="">{labels.allYears}</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          )}
        </div>
      )}
      {shown.length === 0 ? (
        <EmptyState>{labels.empty}</EmptyState>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {shown.map((p) => (
            <PhotoTile
              key={p.id}
              url={p.url}
              caption={p.caption}
              meta={[p.village, p.year].filter(Boolean).join(" · ")}
              credit={p.credit && `${labels.credit}: ${p.credit}`}
              sourceUrl={p.sourceUrl}
            />
          ))}
        </div>
      )}
    </>
  );
}
