import { useContext } from 'react';
import { CVContext } from '../../context/CVContext';
import { Wrench } from 'lucide-react';

const SkillsForm = () => {
  const { cvData, updateSkills } = useContext(CVContext);

  return (
    <div className="form-card">
      <h2 className="form-section-heading">
        <Wrench size={20} className="section-icon" />
        Skills
      </h2>
      <div>
        <label className="form-label">Technical Skills (Comma separated)</label>
        <textarea
          value={cvData.skills}
          onChange={(e) => updateSkills(e.target.value)}
          rows="3"
          className="dark-input resize-none"
          placeholder="e.g., JavaScript, React, Node.js, Python"
        ></textarea>
      </div>
    </div>
  );
};

export default SkillsForm;
