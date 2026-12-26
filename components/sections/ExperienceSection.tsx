import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EXPERIENCE } from "@/lib/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line py-16 md:py-24">
      <Reveal>
        <Container>
          <SectionHeader
            index="02"
            title="Experience"
            subtitle="Three years in production, across AI document processing, vehicle valuation and payments."
          />

          <div>
            {EXPERIENCE.map((item, idx) => (
              <div
                key={item.company}
                className={`grid grid-cols-1 gap-4 py-6 md:grid-cols-[240px_minmax(0,1fr)] md:gap-x-12 md:py-8 ${
                  idx === 0 ? "pt-0 md:pt-0" : "border-t border-line"
                }`}
              >
                <div>
                  <p className="font-mono text-xs leading-4 tabular-nums text-ink-3">
                    {item.period}
                  </p>
                  <p className="mt-2 text-[15px] leading-5 text-ink">
                    {item.company}
                  </p>
                  {item.note ? (
                    <p className="mt-2 font-mono text-xs leading-4 text-ink-3">
                      {item.note}
                    </p>
                  ) : null}
                </div>

                <div>
                  {item.roles.map((role, rIdx) => (
                    <div
                      key={role.title}
                      className={
                        rIdx > 0
                          ? "mt-7 border-t border-dashed border-line pt-7"
                          : ""
                      }
                    >
                      <h3 className="text-lg font-medium leading-6 text-ink">
                        {role.title}
                      </h3>
                      {role.period ? (
                        <p className="mt-1 font-mono text-xs leading-4 tabular-nums text-ink-3">
                          {role.period}
                        </p>
                      ) : null}
                      <ul className="mt-3 grid gap-2">
                        {role.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="relative pl-4 text-[15px] leading-[22px] text-ink-2 before:absolute before:left-0 before:top-[10px] before:h-px before:w-1.5 before:bg-ink-3"
                          >
                            {bullet.prefix}
                            {bullet.emphasis ? (
                              <strong className="font-medium tabular-nums text-ink">
                                {bullet.emphasis}
                              </strong>
                            ) : null}
                            {bullet.suffix ?? ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
