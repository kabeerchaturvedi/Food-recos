import type { ReactNode } from "react";
import { BAZAARS, LAKE, MAP, PARKS, project, ROADS, WALLED_CITY } from "@/lib/city-map";
import type { LatLng } from "@/types/food";

interface View {
  x: number;
  y: number;
  width: number;
  height: number;
}

const WHOLE_CITY: View = { x: 0, y: 0, ...MAP };

/** Where a pin goes, as percentages of the part of the map on show. */
export function pinPosition(at: LatLng, view: View = WHOLE_CITY) {
  const { x, y } = project(at);
  return { left: `${((x - view.x) / view.width) * 100}%`, top: `${((y - view.y) / view.height) * 100}%` };
}

/** The drawn map. Pins go in as children, placed with `pinPosition`. */
export function CityMap({ view = WHOLE_CITY, className = "", children }: { view?: View; className?: string; children: ReactNode }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-map-land ${className}`}>
      <svg viewBox={`${view.x} ${view.y} ${view.width} ${view.height}`} aria-hidden="true" className="block h-auto w-full">
        {PARKS.map((d) => <path key={d} d={d} className="fill-map-park" />)}
        <path d={LAKE} className="fill-map-water" />
        <g fill="none" strokeWidth="5" strokeLinejoin="round" className="stroke-map-road">
          {ROADS.map((d) => <path key={d} d={d} />)}
        </g>
        <path d={WALLED_CITY} strokeWidth="1.5" className="fill-map-wall stroke-map-wall-edge" />
        <g fill="none" strokeWidth="4" className="stroke-map-bazaar">
          {BAZAARS.map((d) => <path key={d} d={d} />)}
        </g>
      </svg>
      {children}
    </div>
  );
}
