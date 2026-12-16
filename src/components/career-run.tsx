import {
  engagements,
  monthIndex,
  runStart,
  runEnd,
  spanMonths,
  type Engagement,
} from "@/content/work";

/**
 * The career as a measure, drawn to true scale on one calendar axis.
 *
 * Engagements overlap (A.P.P runs alongside Roomvu and Levita), so they are
 * packed into lanes rather than laid end to end: a sum of months would claim
 * more years than the calendar holds.
 *
 * Same notation as every other rule on the site, so the hero teaches the
 * grammar once before the work section uses it. Survey orange is not used
 * here: nothing on this line is an "after" state, and the colour means one
 * thing only.
 */
function packLanes(items: Engagement[]): Engagement[][] {
  const lanes: Engagement[][] = [];
  const byStart = [...items].sort(
    (a, b) => monthIndex(a.start) - monthIndex(b.start),
  );
  for (const e of byStart) {
    const lane = lanes.find(
      (l) => monthIndex(l[l.length - 1].end) <= monthIndex(e.start),
    );
    if (lane) lane.push(e);
    else lanes.push([e]);
  }
  return lanes;
}

export function CareerRun() {
  const lanes = packLanes(engagements);
  const axis = runEnd - runStart;

  const startYear = Math.floor(runStart / 12);
  const years = Math.floor(spanMonths / 12);

  return (
    <figure className="w-full">
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-base text-foreground sm:text-lg">
          {years}+ years, {engagements.length} companies, drawn to scale
        </span>
        <span className="annotation">{startYear} to now</span>
      </figcaption>

      <div className="measure" />

      {/* One lane per run of non-overlapping work. Position and width are
          calendar months, so the drawing is the real shape of it. */}
      <div className="flex flex-col gap-3" role="list">
        {lanes.map((lane) => (
          <div key={lane[0].id} className="relative h-7 w-full">
            {lane.map((e) => {
              const left = monthIndex(e.start) - runStart;
              const width = monthIndex(e.end) - monthIndex(e.start);
              return (
                <div
                  key={e.id}
                  role="listitem"
                  className="absolute top-0 h-full border-l border-line pt-2"
                  style={{
                    left: `${(left / axis) * 100}%`,
                    width: `${(width / axis) * 100}%`,
                  }}
                >
                  <span
                    className="absolute -top-px left-0 h-[3px] w-full bg-line"
                    aria-hidden
                  />
                  <span className="annotation hidden truncate pl-2 lg:block">
                    {e.shortName}
                  </span>
                  <span className="sr-only">
                    {e.company}, {e.start} to {e.end}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </figure>
  );
}
