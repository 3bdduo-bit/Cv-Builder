import { useContext } from 'react';
import { CVContext } from '../../context/CVContext';
import { User } from 'lucide-react';

const PersonalInfoForm = () => {
  const { cvData, updatePersonalInfo } = useContext(CVContext);

  const handleChange = (e) => {
    updatePersonalInfo(e.target.name, e.target.value);
  };

  return (
    <div className="form-card">
      <h2 className="form-section-heading">
        <User size={20} className="section-icon" />
        Personal Information
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <div>
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={cvData.personalInfo.fullName}
            onChange={handleChange}
            className="dark-input"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            value={cvData.personalInfo.email}
            onChange={handleChange}
            className="dark-input"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="form-label">Phone</label>
          <input
            type="tel"
            name="phone"
            value={cvData.personalInfo.phone}
            onChange={handleChange}
            className="dark-input"
            placeholder="(555) 123-4567"
          />
        </div>
        <div>
          <label className="form-label">Address</label>
          <input
            type="text"
            name="address"
            value={cvData.personalInfo.address}
            onChange={handleChange}
            className="dark-input"
            placeholder="City, State"
          />
        </div>
        <div>
          <label className="form-label">LinkedIn</label>
          <input
            type="text"
            name="linkedin"
            value={cvData.personalInfo.linkedin}
            onChange={handleChange}
            className="dark-input"
            placeholder="linkedin.com/in/johndoe"
          />
        </div>
        <div>
          <label className="form-label">GitHub / Website</label>
          <input
            type="text"
            name="github"
            value={cvData.personalInfo.github}
            onChange={handleChange}
            className="dark-input"
            placeholder="github.com/johndoe"
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoForm;
