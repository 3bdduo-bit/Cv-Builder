import PersonalInfoForm from './PersonalInfoForm';
import SummaryForm from './SummaryForm';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import SkillsForm from './SkillsForm';

const CVForm = () => {
  return (
    <div className="w-full mx-auto py-6">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to from-purple-400 via-fuchsia-400 to-indigo-400 inline-block mb-2 tracking-tight">
          CV Builder Pro
        </h1>
        <p className="text-slate-400 font-medium text-sm">Build your ATS-friendly resume in minutes.</p>
      </div>
      <PersonalInfoForm />
      <SummaryForm />
      <ExperienceForm />
      <EducationForm />
      <SkillsForm />
    </div>
  );
};

export default CVForm;
