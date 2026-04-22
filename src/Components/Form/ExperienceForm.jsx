import { useContext } from 'react';
import { CVContext } from '../../context/CVContext';
import { Briefcase, Plus, Trash2 } from 'lucide-react';

const ExperienceForm = () => {
  const { cvData, addExperience, updateExperience, removeExperience } = useContext(CVContext);

  return (
    <div className="form-card">
      <h2 className="form-section-heading" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Briefcase size={20} className="section-icon" />
          Work Experience
        </div>
        <button onClick={addExperience} className="add-btn">
          <Plus size={16} /> Add Experience
        </button>
      </h2>

      <div className="space-y-6">
        {cvData.experience.map((exp) => (
          <div key={exp.id} className="entry-card">
            <button
              onClick={() => removeExperience(exp.id)}
              className="delete-btn"
              title="Remove Experience"
            >
              <Trash2 size={18} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4 sm:gap-6 sm:mt-5">
              <div>
                <label className="form-label">Company</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                  className="dark-input"
                  placeholder="Company Name"
                />
              </div>
              <div>
                <label className="form-label">Position</label>
                <input
                  type="text"
                  value={exp.position}
                  onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                  className="dark-input"
                  placeholder="Job Title"
                />
              </div>
              <div>
                <label className="form-label">Start Date</label>
                <input
                  type="text"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                  className="dark-input"
                  placeholder="e.g., Jan 2020"
                />
              </div>
              <div>
                <label className="form-label">End Date</label>
                <input
                  type="text"
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                  className="dark-input"
                  placeholder="e.g., Present"
                />
              </div>
              <div className="md:col-span-2">
                <label className="form-label">Description</label>
                <textarea
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                  rows="3"
                  className="dark-input resize-none"
                  placeholder="Describe your responsibilities and achievements..."
                ></textarea>
              </div>
            </div>
          </div>
        ))}
        {cvData.experience.length === 0 && (
          <p className="empty-state">No experience added yet.</p>
        )}
      </div>
    </div>
  );
};

export default ExperienceForm;
