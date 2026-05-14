import React, { useState, useCallback, useEffect, useRef, memo } from 'react';

/**
 * COMPLETE PROFESSIONAL STATE SHAPE
 */
const initialData = {
  personal: { 
    name: '', email: '', title: '', phone: '', address: '', 
    linkedin: '', github: '', website: '', upwork: '', behance: '', dribbble: '' 
  },
  summary: '',
  experience: [],
  education: [],
  projects: [],
  skills: [],
  languages: [],
  certifications: [],
  awards: [],
  interests: [],
  references: [],
};

const validate = (data) => {
  const err = {};
  if (!data.personal?.name?.trim()) err.name = 'Required';
  if (!data.personal?.title?.trim()) err.title = 'Required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personal?.email)) err.email = 'Invalid email';
  
  const checkDates = (items, prefix) => {
    items?.forEach((item, i) => {
      if (item.endDate && item.startDate && new Date(item.endDate) < new Date(item.startDate)) {
        err[`${prefix}-${i}-dates`] = 'End date must be after start date';
      }
    });
  };

  checkDates(data.experience, 'exp');
  checkDates(data.education, 'edu');

  return err;
};

const FormInput = memo(({ label, value: externalValue, onChange, error, maxLength, id, type = "text", ...props }) => {
  const [localValue, setLocalValue] = useState(externalValue);
  const timerRef = useRef(null);

  useEffect(() => {
    setLocalValue(externalValue);
  }, [externalValue]);

  const handleChange = (e) => {
    const val = e.target.value;
    setLocalValue(val);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onChange(val);
    }, 300);
  };

  return (
    <div className="flex flex-col gap-1 mb-4">
      <label htmlFor={id} className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{label}</label>
      <input
        id={id}
        type={type}
        value={localValue || ''}
        onChange={handleChange}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`bg-zinc-900/50 border ${error ? 'border-red-500' : 'border-zinc-800'} rounded-lg px-4 py-2 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-600 transition-all`}
        {...props}
      />
      {error && <span id={`${id}-error`} role="alert" className="text-xs text-red-500">{error}</span>}
    </div>
  );
});

const PersonalSection = memo(({ data, onChange, errors }) => {
  const handleChange = useCallback((field, value) => {
    onChange('personal', { ...data, [field]: value });
  }, [data, onChange]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 bg-zinc-900/20 p-6 rounded-2xl border border-zinc-800/50">
      <h2 className="col-span-full text-lg font-bold text-zinc-400 uppercase tracking-widest mb-4">Personal & Social Links</h2>
      <FormInput id="name" label="Full Name" value={data.name} onChange={(v) => handleChange('name', v)} error={errors.name} maxLength={50} />
      <FormInput id="title" label="Professional Title" value={data.title} onChange={(v) => handleChange('title', v)} error={errors.title} maxLength={50} />
      <FormInput id="email" label="Email" type="email" value={data.email} onChange={(v) => handleChange('email', v)} error={errors.email} maxLength={50} />
      <FormInput id="phone" label="Phone" value={data.phone} onChange={(v) => handleChange('phone', v)} maxLength={20} />
      <FormInput id="address" label="Location" value={data.address} onChange={(v) => handleChange('address', v)} maxLength={100} />
      <FormInput id="website" label="Portfolio Website" value={data.website} onChange={(v) => handleChange('website', v)} maxLength={100} />
      
      <div className="col-span-full h-px bg-zinc-800/50 my-4" />
      
      <FormInput id="linkedin" label="LinkedIn" value={data.linkedin} onChange={(v) => handleChange('linkedin', v)} maxLength={100} />
      <FormInput id="github" label="GitHub" value={data.github} onChange={(v) => handleChange('github', v)} maxLength={100} />
      <FormInput id="upwork" label="Upwork Profile" value={data.upwork} onChange={(v) => handleChange('upwork', v)} maxLength={100} />
      <FormInput id="behance" label="Behance" value={data.behance} onChange={(v) => handleChange('behance', v)} maxLength={100} />
      <FormInput id="dribbble" label="Dribbble" value={data.dribbble} onChange={(v) => handleChange('dribbble', v)} maxLength={100} />
    </div>
  );
});

const SummarySection = memo(({ value, onChange }) => (
  <div className="space-y-4 bg-zinc-900/20 p-6 rounded-2xl border border-zinc-800/50 mt-8">
    <h2 className="text-lg font-bold text-zinc-300 uppercase tracking-widest">Professional Summary</h2>
    <textarea
      value={value}
      onChange={(e) => onChange('summary', e.target.value)}
      maxLength={500}
      placeholder="Briefly describe your career goals and key achievements..."
      className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-700 h-32 transition-all"
    />
  </div>
));

const ListSection = memo(({ title, items, fields, onUpdate, onAdd, onRemove, errors, sectionName, colorClass = "zinc" }) => {
  const lastItemRef = useRef(null);
  useEffect(() => {
    if (items.length > 0 && lastItemRef.current) lastItemRef.current.focus();
  }, [items.length]);

  return (
    <div className="space-y-6 mt-8">
      <div className="flex justify-between items-center">
        <h2 className={`text-lg font-bold text-zinc-400 uppercase tracking-widest`}>{title}</h2>
        <button 
          onClick={onAdd}
          className={`text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-4 py-2 rounded-lg border border-white/5 transition-all`}
        >
          + Add {title}
        </button>
      </div>
      <div className={items.length > 10 ? "max-h-[600px] overflow-y-auto pr-2 space-y-4" : "space-y-4"}>
        {items.map((item, index) => (
          <div key={item.id} className={`p-6 border border-zinc-800 rounded-2xl bg-zinc-900/40 backdrop-blur-sm relative group hover:border-zinc-700 transition-colors`}>
            <button 
              onClick={() => window.confirm('Are you sure?') && onRemove(item.id)}
              className="absolute top-4 right-4 text-zinc-600 hover:text-red-400 transition-colors text-xs font-bold uppercase tracking-tighter"
            >
              Remove
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => (
                field.type === 'textarea' ? (
                  <div key={field.name} className="col-span-full flex flex-col gap-1">
                    <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{field.label}</label>
                    <textarea 
                      value={item[field.name]} 
                      onChange={(e) => onUpdate(item.id, field.name, e.target.value)}
                      maxLength={field.maxLength || 300}
                      className={`bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-700 h-24 transition-all`}
                    />
                  </div>
                ) : (
                  <FormInput 
                    key={field.name}
                    id={`${sectionName}-${index}-${field.name}`}
                    label={field.label}
                    type={field.type}
                    value={item[field.name]}
                    onChange={(v) => onUpdate(item.id, field.name, v)}
                    maxLength={field.maxLength}
                    error={errors[`${sectionName}-${index}-${field.name}`]}
                    ref={index === items.length - 1 && field.focus ? lastItemRef : null}
                  />
                )
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

const CVForm = ({ previewRef }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('cv-data');
    return saved ? JSON.parse(saved) : initialData;
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => localStorage.setItem('cv-data', JSON.stringify(data)), 500);
    return () => clearTimeout(timer);
  }, [data]);

  useEffect(() => { if (previewRef) previewRef.current = data; }, [data, previewRef]);
  useEffect(() => { setErrors(validate(data)); }, [data]);

  const handleUpdate = useCallback((section, value) => setData(prev => ({ ...prev, [section]: value })), []);
  const updateArrayItem = useCallback((section, id, field, value) => {
    setData(prev => ({ ...prev, [section]: prev[section].map(item => item.id === id ? { ...item, [field]: value } : item) }));
  }, []);
  const addItem = useCallback((section, template) => {
    setData(prev => ({ ...prev, [section]: [...prev[section], { id: crypto.randomUUID(), ...template }] }));
  }, []);
  const removeItem = useCallback((section, id) => setData(prev => ({ ...prev, [section]: prev[section].filter(item => item.id !== id) })), []);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-12 pb-24">
      <div>
        <h1 className="text-4xl font-black bg-gradient-to-r from-zinc-300 via-zinc-500 to-zinc-400 bg-clip-text text-transparent tracking-tight">
          CV BUILDER PRO
        </h1>
        <p className="text-zinc-500 mt-2 font-medium">Build your complete professional resume with real-time preview.</p>
      </div>

      <PersonalSection data={data.personal} onChange={handleUpdate} errors={errors} />
      <SummarySection value={data.summary} onChange={handleUpdate} />

      <ListSection 
        title="Work Experience" sectionName="exp" items={data.experience} 
        fields={[
          { name: 'title', label: 'Job Title', maxLength: 50, focus: true },
          { name: 'company', label: 'Company', maxLength: 50 },
          { name: 'startDate', label: 'Start Date', type: 'date' },
          { name: 'endDate', label: 'End Date', type: 'date' },
          { name: 'description', label: 'Description', type: 'textarea', maxLength: 500 },
        ]}
        onUpdate={(id, f, v) => updateArrayItem('experience', id, f, v)}
        onAdd={() => addItem('experience', { title: '', company: '', startDate: '', endDate: '', description: '' })}
        onRemove={(id) => removeItem('experience', id)} errors={errors}
      />

      <ListSection 
        title="Education" sectionName="edu" items={data.education} 
        fields={[
          { name: 'school', label: 'School / University', maxLength: 100, focus: true },
          { name: 'degree', label: 'Degree / Field of Study', maxLength: 100 },
          { name: 'startDate', label: 'Start Date', type: 'date' },
          { name: 'endDate', label: 'End Date', type: 'date' },
        ]}
        onUpdate={(id, f, v) => updateArrayItem('education', id, f, v)}
        onAdd={() => addItem('education', { school: '', degree: '', startDate: '', endDate: '' })}
        onRemove={(id) => removeItem('education', id)} errors={errors}
      />

      <ListSection 
        title="Projects" sectionName="proj" items={data.projects} 
        fields={[
          { name: 'name', label: 'Project Name', maxLength: 100, focus: true },
          { name: 'link', label: 'Project Link', maxLength: 200 },
          { name: 'description', label: 'Description', type: 'textarea', maxLength: 300 },
        ]}
        onUpdate={(id, f, v) => updateArrayItem('projects', id, f, v)}
        onAdd={() => addItem('projects', { name: '', link: '', description: '' })}
        onRemove={(id) => removeItem('projects', id)} errors={errors}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="bg-zinc-900/20 p-6 rounded-2xl border border-zinc-800/50">
          <h2 className="text-lg font-bold text-zinc-400 uppercase tracking-widest mb-4">Skills</h2>
          <textarea
            value={data.skills.join(', ')}
            onChange={(e) => handleUpdate('skills', e.target.value.split(',').map(s => s.trim()))}
            placeholder="React, Node.js, Leadership..."
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-700 h-32"
          />
        </div>
        <div className="bg-zinc-900/20 p-6 rounded-2xl border border-zinc-800/50">
          <h2 className="text-lg font-bold text-zinc-400 uppercase tracking-widest mb-4">Languages</h2>
          <textarea
            value={data.languages.join(', ')}
            onChange={(e) => handleUpdate('languages', e.target.value.split(',').map(s => s.trim()))}
            placeholder="English (Fluent), Spanish (Native)..."
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-700 h-32"
          />
        </div>
      </div>

      <ListSection 
        title="Certifications" sectionName="cert" items={data.certifications} 
        fields={[
          { name: 'name', label: 'Certification Name', maxLength: 100, focus: true },
          { name: 'issuer', label: 'Issuing Organization', maxLength: 100 },
          { name: 'date', label: 'Date', type: 'date' },
        ]}
        onUpdate={(id, f, v) => updateArrayItem('certifications', id, f, v)}
        onAdd={() => addItem('certifications', { name: '', issuer: '', date: '' })}
        onRemove={(id) => removeItem('certifications', id)} errors={errors}
      />

      <ListSection 
        title="Awards & Honors" sectionName="award" items={data.awards} 
        fields={[
          { name: 'name', label: 'Award Name', maxLength: 100, focus: true },
          { name: 'issuer', label: 'Issuer', maxLength: 100 },
          { name: 'date', label: 'Date', type: 'date' },
        ]}
        onUpdate={(id, f, v) => updateArrayItem('awards', id, f, v)}
        onAdd={() => addItem('awards', { name: '', issuer: '', date: '' })}
        onRemove={(id) => removeItem('awards', id)} errors={errors}
      />

      <ListSection 
        title="Professional References" sectionName="ref" items={data.references} 
        fields={[
          { name: 'name', label: 'Reference Name', maxLength: 50, focus: true },
          { name: 'position', label: 'Position / Relationship', maxLength: 50 },
          { name: 'contact', label: 'Contact Info (Email/Phone)', maxLength: 100 },
        ]}
        onUpdate={(id, f, v) => updateArrayItem('references', id, f, v)}
        onAdd={() => addItem('references', { name: '', position: '', contact: '' })}
        onRemove={(id) => removeItem('references', id)} errors={errors}
      />

      <div className="bg-zinc-900/20 p-6 rounded-2xl border border-zinc-800/50 mt-8">
        <h2 className="text-lg font-bold text-zinc-400 uppercase tracking-widest mb-4">Interests & Hobbies</h2>
        <textarea
          value={data.interests.join(', ')}
          onChange={(e) => handleUpdate('interests', e.target.value.split(',').map(s => s.trim()))}
          placeholder="Photography, Hiking, Open Source..."
          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-700 h-24"
        />
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-zinc-800/50 text-[10px] uppercase font-bold tracking-widest text-zinc-600">
        <span>Gray Edition • CV Suite</span>
        <span>Auto-saved to LocalStorage</span>
      </div>
    </div>
  );
};

export default memo(CVForm);
