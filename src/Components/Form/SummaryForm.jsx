import { useContext } from 'react';
import { CVContext } from '../../context/CVContext';
import { FileText } from 'lucide-react';

const SummaryForm = () => {
  const { cvData, updateSummary } = useContext(CVContext);

  return (
    <div className="form-card">
      <h2 className="form-section-heading">
        <FileText size={20} className="section-icon" />
        Professional Summary
      </h2>
      <div>
        <label className="form-label">Summary</label>
        <textarea
          value={cvData.summary}
          onChange={(e) => updateSummary(e.target.value)}
          rows="4"
          className="dark-input resize-none"
          placeholder="Write a brief professional summary..."
        ></textarea>
      </div>
    </div>
  );
};

export default SummaryForm;
