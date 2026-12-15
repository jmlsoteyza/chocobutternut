import { experienceData } from '@/components/experience/experienceData';

export default function Experience() {
  return (
    <>
      <section className="mx-auto w-full max-w-3xl px-10 pt-16">
        <h3 className="text-text-heading pb-4 text-xl">Experience</h3>
        <p className="pb-12 text-sm font-medium">
          These are all the certificates that I accumulate throughout my career
          and schools.
        </p>
        {experienceData.map(
          ({
            id,
            role,
            company,
            location,
            workType,
            year,
            highlights,
            skills,
            logo,
            logoSizeExperience,
            logoHoverColor
          }) => {
            const Logo = logo;
            return (
              <div key={id} className="group flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/4 bg-[#0F0F11]">
                    <Logo
                      className={`${logoSizeExperience ?? 'size-5'}`}
                      style={{
                        // logoHoverColor uses its color.
                        color: logoHoverColor
                      }}
                    />
                  </div>
                  <div className="my-2 w-px flex-1 bg-white/10" />
                </div>

                <div className="flex w-full flex-col pb-12 group-last:pb-0">
                  <div className="flex w-full items-start justify-between gap-4">
                    <div className="flex flex-col">
                      <div className="inline-flex items-center gap-1">
                        <h3 className="text-text-highlight text-base font-semibold">
                          {role}
                        </h3>
                      </div>

                      <p className="text-[14px] font-medium text-white/80">
                        {company}
                      </p>

                      <div className="inline-flex flex-wrap items-center gap-2 pt-0.5 text-[13px] font-medium">
                        <p>{location}</p>
                        <span className="text-text-small">·</span>
                        <p>{workType}</p>
                      </div>
                    </div>

                    <span className="shrink-0 text-[13px]">{year}</span>
                  </div>
                  <div className="flex flex-col gap-2.5 pt-4">
                    {highlights.map((item, index) => (
                      <p
                        key={index}
                        className="text-text-primary text-[14.5px] "
                      >
                        {item}
                      </p>
                    ))}
                  </div>

                  <div className="flex flex-row flex-wrap gap-2 pt-5 text-xs">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#27272B] bg-[#0C0C0F] px-4.5 py-1.5 text-[13px] leading-tight font-medium text-white/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          }
        )}
      </section>
    </>
  );
}
