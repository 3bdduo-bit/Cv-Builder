import { useContext, forwardRef } from 'react';
import { CVContext } from '../../context/CVContext';

const CVPreview = forwardRef((props, ref) => {
  const { cvData } = useContext(CVContext);

  const skillsList = cvData.skills
    ? cvData.skills.split(',').map((s) => s.trim()).filter((s) => s)
    : [];

  return (
    <div 
      ref={ref} 
      className="bg-white p-4 sm:p-10 print:p-10 mx-auto w-full max-w-[21cm] min-h-auto sm:min-h-[29.7cm] print:min-h-[29.7cm] shadow-lg print:shadow-none print:m-0 cv-preview text-gray-900"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      {/* Header / Personal Info */}
      <header className="border-b-2 border-gray-900 pb-3 sm:pb-4 print:pb-4 mb-4 sm:mb-6 print:mb-6 text-center">
        <h1 className="text-xl sm:text-3xl print:text-3xl font-bold uppercase tracking-wide mb-1 sm:mb-2 print:mb-2">
          {cvData.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="text-[10px] sm:text-sm print:text-sm flex flex-wrap justify-center gap-x-2 sm:gap-x-4 print:gap-x-4 gap-y-1 text-gray-700">
          {cvData.personalInfo.email && <span>{cvData.personalInfo.email}</span>}
          {cvData.personalInfo.phone && <span>{cvData.personalInfo.phone}</span>}
          {cvData.personalInfo.address && <span>{cvData.personalInfo.address}</span>}
          {cvData.personalInfo.linkedin && <span>{cvData.personalInfo.linkedin}</span>}
          {cvData.personalInfo.github && <span>{cvData.personalInfo.github}</span>}
        </div>
      </header>

      {/* Summary */}
      {cvData.summary && (
        <section className="mb-4 sm:mb-6 print:mb-6">
          <h2 className="text-sm sm:text-lg print:text-lg font-bold uppercase tracking-wider mb-1 sm:mb-2 print:mb-2 border-b border-gray-300 pb-1">
            Professional Summary
          </h2>
          <p className="text-[10px] sm:text-sm print:text-sm leading-relaxed whitespace-pre-line">
            {cvData.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {cvData.experience.length > 0 && (
        <section className="mb-4 sm:mb-6 print:mb-6">
          <h2 className="text-sm sm:text-lg print:text-lg font-bold uppercase tracking-wider mb-2 sm:mb-3 print:mb-3 border-b border-gray-300 pb-1">
            Work Experience
          </h2>
          <div className="space-y-3 sm:space-y-4 print:space-y-4">
            {cvData.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-0.5 sm:mb-1 print:mb-1">
                  <h3 className="font-bold text-xs sm:text-base print:text-base">{exp.position}</h3>
                  <span className="text-[10px] sm:text-sm print:text-sm font-medium italic">
                    {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : ''}
                  </span>
                </div>
                <div className="text-[10px] sm:text-sm print:text-sm font-medium mb-1 sm:mb-2 print:mb-2">{exp.company}</div>
                {exp.description && (
                  <p className="text-[10px] sm:text-sm print:text-sm leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {cvData.education.length > 0 && (
        <section className="mb-4 sm:mb-6 print:mb-6">
          <h2 className="text-sm sm:text-lg print:text-lg font-bold uppercase tracking-wider mb-2 sm:mb-3 print:mb-3 border-b border-gray-300 pb-1">
            Education
          </h2>
          <div className="space-y-2 sm:space-y-3 print:space-y-3">
            {cvData.education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-bold text-xs sm:text-base print:text-base">{edu.school}</h3>
                  <div className="text-[10px] sm:text-sm print:text-sm">{edu.degree}</div>
                </div>
                <div className="text-[10px] sm:text-sm print:text-sm font-medium italic text-right">
                  {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skillsList.length > 0 && (
        <section className="mb-4 sm:mb-6 print:mb-6">
          <h2 className="text-sm sm:text-lg print:text-lg font-bold uppercase tracking-wider mb-2 sm:mb-3 print:mb-3 border-b border-gray-300 pb-1">
            Skills
          </h2>
          <div className="text-[10px] sm:text-sm print:text-sm">
            {skillsList.join(' • ')}
          </div>
        </section>
      )}
    </div>
  );
});

CVPreview.displayName = 'CVPreview';

export default CVPreview;
