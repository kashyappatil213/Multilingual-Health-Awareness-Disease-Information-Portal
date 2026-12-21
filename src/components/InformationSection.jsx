import {
  AlertCircle,
  Stethoscope,
  FlaskConical,
  ShieldCheck,
  Syringe,
  Pill,
  CheckCircle2
} from 'lucide-react';

const SECTION_META = {
  causes: { icon: AlertCircle, accent: 'bg-[#e8f2fc] text-[#0b5ea8]', border: 'border-[#c9ddf2]' },
  symptoms: { icon: Stethoscope, accent: 'bg-[#fef3c7] text-[#9a3412]', border: 'border-[#f3d9a4]' },
  diagnosis: { icon: FlaskConical, accent: 'bg-[#eef2ff] text-[#3730a3]', border: 'border-[#ccd5fb]' },
  prevention: { icon: ShieldCheck, accent: 'bg-[#e7f6ee] text-[#1c7c54]', border: 'border-[#b9e4cd]' },
  vaccination: { icon: Syringe, accent: 'bg-[#e6f6f5] text-[#0f766e]', border: 'border-[#b7e4e0]' },
  treatment: { icon: Pill, accent: 'bg-[#f0f7fd] text-[#084a85]', border: 'border-[#c4def7]' }
};

export function InformationSection({ sectionKey, heading, data, tableNote }) {
  const meta = SECTION_META[sectionKey] || SECTION_META.causes;
  const Icon = meta.icon;

  return (
    <section
      id={sectionKey}
      className="section-anchor rounded-2xl border border-[#d9e4ef] bg-white p-5 shadow-xs sm:p-6"
      aria-labelledby={`heading-${sectionKey}`}
    >
      <div className="mb-4 flex items-center gap-3 border-b border-[#e8eff6] pb-3.5">
        <span
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${meta.accent} ${meta.border}`}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" strokeWidth={2.2} />
        </span>
        <h2
          id={`heading-${sectionKey}`}
          className="text-xl font-bold leading-snug text-[#172536] sm:text-2xl"
        >
          {heading}
        </h2>
      </div>

      {data.statusBadge && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#b9e4cd] bg-[#e7f6ee] px-3.5 py-1.5 text-sm font-semibold text-[#145c3e]">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{data.statusBadge}</span>
        </div>
      )}

      {data.intro && (
        <p className="mb-4 text-base leading-relaxed text-[#2c4157] sm:text-[1.0625rem]">
          {data.intro}
        </p>
      )}

      {data.points && data.points.length > 0 && (
        <ul className="space-y-3">
          {data.points.map((point, index) => (
            <li
              key={index}
              className="rounded-xl border border-[#e6edf5] bg-[#f9fbfd] p-4"
            >
              <p className="text-base font-bold leading-snug text-[#084a85] sm:text-[1.05rem]">
                {point.title}
              </p>
              <p className="mt-1 text-base leading-relaxed text-[#33485e]">
                {point.text}
              </p>
            </li>
          ))}
        </ul>
      )}

      {data.table && (
        <div className="mt-5">
          <div className="overflow-x-auto rounded-xl border border-[#d6e0eb]">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
              <thead className="bg-[#e8f2fc] text-[#084a85]">
                <tr>
                  {data.table.headers.map((header, idx) => (
                    <th key={idx} className="border-b border-[#d6e0eb] px-3.5 py-3 font-bold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#f8fafc]' : 'bg-white'}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`border-b border-[#e8eff6] px-3.5 py-3 align-top text-[#283c52] ${
                          cIdx === 0 ? 'font-semibold text-[#172536]' : ''
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {tableNote && (
            <p className="mt-2 text-xs text-[#5b6f84]">{tableNote}</p>
          )}
        </div>
      )}

      {data.safetyNote && (
        <div className="mt-5 rounded-xl border border-[#f5d0a9] bg-[#fff8ed] px-4 py-3.5 text-sm font-medium leading-relaxed text-[#7c3f09] sm:text-base">
          {data.safetyNote}
        </div>
      )}
    </section>
  );
}
