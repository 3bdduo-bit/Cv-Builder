import { useContext } from 'react';
import { CVContext } from '../../context/CVContext';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

const EducationForm = () => {
  const { cvData, addEducation, updateEducation, removeEducation } = useContext(CVContext);

  return (
    <div className="form-card">
      <h2 className="form-section-heading" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <GraduationCap size={20} className="section-icon" />
          Education
        </div>
        <button onClick={addEducation} className="add-btn">
          <Plus size={16} /> Add Education
        </button>
      </h2>

      <div className="space-y-6">
        {cvData.education.map((edu) => (
          <div key={edu.id} className="entry-card">
            <button
              onClick={() => removeEducation(edu.id)}
              className="delete-btn"
              title="Remove Education"
            >
              <Trash2 size={18} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4 sm:gap-6 sm:mt-5">
              <div>
                <label className="form-label">School / University</label>
                <input
                  type="text"
                  value={edu.school}
                  onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                  className="dark-input"
                  placeholder="School Name"
                />
              </div>
              <div>
                <label className="form-label">Degree / Field of Study</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                  className="dark-input"
                  placeholder="e.g., B.S. Computer Science"
                />
              </div>
              <div>
                <label className="form-label">Start Date</label>
                <input
                  type="text"
                  value={edu.startDate}
                  onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                  className="dark-input"
                  placeholder="e.g., Sep 2015"
                />
              </div>
              <div>
                <label className="form-label">End Date</label>
                <input
                  type="text"
                  value={edu.endDate}
                  onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                  className="dark-input"
                  placeholder="e.g., May 2019"
                />
              </div>
            </div>
          </div>
        ))}
        {cvData.education.length === 0 && (
          <p className="empty-state">No education added yet.</p>
        )}
      </div>
    </div>
  );
};

export default EducationForm;
