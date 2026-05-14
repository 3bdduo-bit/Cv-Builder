import { forwardRef, useState, useEffect } from 'react';

const CVPreview = forwardRef(({ dataRef }, ref) => {
  const [data, setData] = useState(dataRef.current);

  useEffect(() => {
    const interval = setInterval(() => {
      if (JSON.stringify(data) !== JSON.stringify(dataRef.current)) {
        setData({ ...dataRef.current });
      }
    }, 500);
    return () => clearInterval(interval);
  }, [data, dataRef]);

  const { personal, summary, experience, education, projects, skills, languages, certifications, awards, interests, references } = data;

  const hasSocials = personal.linkedin || personal.github || personal.upwork || personal.behance || personal.dribbble;

  return (
    <div 
      ref={ref} 
      className="bg-white p-8 sm:p-12 print:p-10 mx-auto w-full max-w-[21cm] min-h-auto sm:min-h-[29.7cm] print:min-h-[29.7cm] shadow-2xl print:shadow-none print:m-0 cv-preview text-slate-900 flex flex-col gap-8"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Header */}
      <header className="border-b-4 border-slate-900 pb-6 text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-1">
          {personal.name || 'Your Name'}
        </h1>
        <p className="text-xl font-bold text-slate-600 uppercase tracking-widest mb-4">
          {personal.title || 'Professional Title'}
        </p>
        
        <div className="text-xs flex flex-wrap justify-center gap-x-4 gap-y-2 text-slate-500 font-medium mb-4">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.address && <span>{personal.address}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>

        {hasSocials && (
          <div className="text-[10px] flex flex-wrap justify-center gap-x-3 gap-y-1 text-slate-400 font-bold uppercase tracking-wider">
            {personal.linkedin && <span>LinkedIn</span>}
            {personal.github && <span>GitHub</span>}
            {personal.upwork && <span>Upwork</span>}
            {personal.behance && <span>Behance</span>}
            {personal.dribbble && <span>Dribbble</span>}
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left Column (Main Content) */}
        <div className="md:col-span-2 space-y-8">
          {/* Summary */}
          {summary && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-3 pb-1 tracking-widest">About Me</h2>
              <p className="text-sm leading-relaxed text-slate-700 text-justify">{summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">Experience</h2>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-base text-slate-900">{exp.title}</h3>
                      <span className="text-xs font-bold text-slate-500 uppercase">
                        {exp.startDate} — {exp.endDate || 'Present'}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-slate-600 mb-2 uppercase tracking-wide">{exp.company}</div>
                    {exp.description && (
                      <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">Projects</h2>
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-base">{proj.name}</h3>
                      {proj.link && <span className="text-xs font-medium text-slate-400 italic">{proj.link}</span>}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* References */}
          {references.length > 0 && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">References</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {references.map((ref) => (
                  <div key={ref.id} className="text-sm">
                    <div className="font-bold">{ref.name}</div>
                    <div className="text-slate-500 text-xs">{ref.position}</div>
                    <div className="text-slate-400 text-xs">{ref.contact}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column (Side Info) */}
        <div className="space-y-8">
          {/* Education */}
          {education.length > 0 && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">Education</h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-sm leading-tight mb-1">{edu.school}</h3>
                    <div className="text-xs font-medium text-slate-600 mb-1">{edu.degree}</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">
                      {edu.startDate} — {edu.endDate}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && skills[0] !== "" && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <span key={i} className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded uppercase tracking-wide">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && languages[0] !== "" && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">Languages</h2>
              <div className="space-y-1">
                {languages.map((lang, i) => (
                  <div key={i} className="text-sm font-medium text-slate-700 tracking-tight">
                    • {lang}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications & Awards */}
          {(certifications.length > 0 || awards.length > 0) && (
            <section className="space-y-8">
              {certifications.length > 0 && (
                <div>
                  <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">Certifications</h2>
                  <div className="space-y-3">
                    {certifications.map((cert) => (
                      <div key={cert.id}>
                        <h3 className="font-bold text-xs leading-tight mb-1">{cert.name}</h3>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">{cert.issuer}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {awards.length > 0 && (
                <div>
                  <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">Awards</h2>
                  <div className="space-y-3">
                    {awards.map((award) => (
                      <div key={award.id}>
                        <h3 className="font-bold text-xs leading-tight mb-1">{award.name}</h3>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">{award.issuer} • {award.date}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Interests */}
          {interests.length > 0 && interests[0] !== "" && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-slate-200 mb-4 pb-1 tracking-widest">Interests</h2>
              <p className="text-xs font-medium text-slate-600 leading-relaxed italic">
                {interests.join(' • ')}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
});

CVPreview.displayName = 'CVPreview';

export default CVPreview;
