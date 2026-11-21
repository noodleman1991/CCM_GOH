import SectionContainer, { type SectionPadding } from "@/components/ui/section-container";
import Timeline1, { type Timeline1Fields } from "@/components/blocks/timeline/timeline-1";

interface TimelineRowProps {
  padding?: SectionPadding | null;
  timelines?: Timeline1Fields[] | null;
}

export default function TimelineRow({
  padding,
  timelines,
}: TimelineRowProps) {

  return (
    <SectionContainer padding={padding}>
      {/* SectionContainer already sets the width and side gutters — a second
          set here indented this section from the headings around it. */}
      <div>
        {timelines && timelines?.length > 0 && (
          <div className="max-w-[48rem] mx-auto">
          {timelines?.map((timeline, index) => (
            <Timeline1
              key={index}

              tagLine={timeline.tagLine}
              title={timeline.title}
              body={timeline.body}
            />
          ))}
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
