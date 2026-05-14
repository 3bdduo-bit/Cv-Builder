import { useRef, useState, useCallback } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Download, FileText } from 'lucide-react';
import CVForm from './Components/Form/CVForm';
import CVPreview from './Components/CV/CVPreview';

function App() {
  const componentRef = useRef(null);
  const previewDataRef = useRef({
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
  });

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: 'CV_Builder_Pro',
  });

  const handleExportWord = () => {
    if (!componentRef.current) return;
    
    const content = componentRef.current.innerHTML;
    const header = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>CV Export</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          h1 { color: #000; text-transform: uppercase; border-bottom: 2px solid #000; padding-bottom: 5px; }
          h2 { color: #444; text-transform: uppercase; border-bottom: 1px solid #ccc; padding-bottom: 3px; margin-top: 20px; }
          .grid { display: block; }
          .col-span-2 { width: 100%; }
          .flex { display: block; }
          .justify-between { display: flex; justify-content: space-between; }
          .text-sm { font-size: 10pt; }
          .text-lg { font-size: 14pt; }
          .font-bold { font-weight: bold; }
          section { margin-bottom: 15px; }
          ul { list-style-type: none; padding: 0; }
          .skill-tag { background: #eee; padding: 2px 5px; margin: 2px; display: inline-block; }
        </style>
      </head>
      <body>
        ${content}
      </body>
      </html>`;

    const blob = new Blob(['\ufeff', header], {
      type: 'application/msword'
    });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Builder_Pro.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-slate-500/30 selection:text-slate-200 bg-zinc-950 text-zinc-200 relative overflow-hidden">
      {/* Decorative Grayish Background Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-slate-600/10 blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-zinc-600/10 blur-[120px] pointer-events-none z-0" />
      <div className="fixed top-[30%] right-[-5%] w-[30%] h-[30%] rounded-full bg-slate-400/5 blur-[100px] pointer-events-none z-0" />
      
      {/* Top: Form */}
      <div className="w-full p-5 sm:p-8 lg:p-10 hide-scrollbar border-b border-white/5 z-10 bg-zinc-950/40 backdrop-blur-3xl relative">
        <CVForm previewRef={previewDataRef} />
      </div>

      {/* Bottom: Preview */}
      <div className="w-full p-4 sm:p-8 lg:p-10 relative z-10 flex-1">
        <div className="max-w-[21cm] mx-auto mb-6 flex flex-wrap justify-end gap-3 sticky top-0 z-20 pt-2">
          <button
            onClick={handleExportWord}
            className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-6 py-3 rounded-xl shadow-xl transition-all font-bold tracking-wide transform hover:-translate-y-1 w-full sm:w-auto justify-center border border-white/5"
          >
            <FileText size={20} />
            Export Word
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all font-bold tracking-wide transform hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            <Download size={20} />
            Export PDF
          </button>
        </div>
        
        <div className="pb-8">
          <div className="shadow-[0_0_50px_rgba(0,0,0,0.7)] mx-auto overflow-hidden rounded-xl ring-1 ring-white/10 max-w-[21cm] w-full bg-white transition-all hover:shadow-[0_0_60px_rgba(255,255,255,0.05)] group relative">
            <CVPreview ref={componentRef} dataRef={previewDataRef} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
