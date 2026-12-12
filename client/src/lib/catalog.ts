import { trpc } from "@/lib/trpc";
import type { WallId } from "@shared/brand.config";
import type { inferRouterOutputs } from "@trpc/server";
import { useMemo } from "react";
import type { AppRouter } from "../../../server/routers";

export type RouterOutputs = inferRouterOutputs<AppRouter>;
export type CatalogPiece = RouterOutputs["shop"]["catalog"][number];
export type PublicOrder = RouterOutputs["order"]["byToken"];

export function useCatalog() {
  const q = trpc.shop.catalog.useQuery(undefined, { staleTime: 30_000, refetchOnWindowFocus: true });
  const byWall = useMemo(() => {
    const m: Record<WallId, CatalogPiece[]> = { jackets: [], knits: [], "hats-bags": [], boots: [] };
    for (const p of q.data ?? []) m[p.wall as WallId]?.push(p);
    for (const k of Object.keys(m) as WallId[]) m[k].sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
    return m;
  }, [q.data]);
  const byId = useMemo(() => new Map((q.data ?? []).map(p => [p.id, p])), [q.data]);
  return { ...q, pieces: q.data ?? [], byWall, byId };
}

/** Phones get the half-size copy of a scene picture (`-sm.webp`) when one exists. */
export function sceneImage(url: string, small: boolean) {
  if (!small || !url.startsWith("/scene/pieces/") || !url.endsWith(".webp")) return url;
  return url.replace(/\.webp$/, "-sm.webp");
}
