import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Download } from 'lucide-react';
import { CVProvider } from './context/CVContext';
import CVForm from './Components/Form/CVForm';
import CVPreview from './Components/CV/CVPreview';

function App() {
  const componentRef = useRef(null);
  
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: 'CV_Builder_Pro',
  });

  return (
    <CVProvider>
      <div className="min-h-screen flex flex-col font-sans selection:bg-purple-500/30 selection:text-purple-200 bg-slate-950 text-slate-200 relative overflow-hidden">
        {/* Decorative Background Orbs */}
        <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none z-0" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none z-0" />
        <div className="fixed top-[40%] right-[10%] w-[20%] h-[30%] rounded-full bg-fuchsia-600/10 blur-[100px] pointer-events-none z-0" />

        {/* Top: Form */}
        <div className="w-full p-5 sm:p-8 lg:p-10 hide-scrollbar border-b border-white/10 z-10 bg-slate-950/40 backdrop-blur-3xl relative">
          <CVForm />
        </div>

        {/* Bottom: Preview */}
        <div className="w-full p-4 sm:p-8 lg:p-10 relative z-10 flex-1">
          <div className="max-w-[21cm] mx-auto mb-6 flex justify-end sticky top-0 z-20 pt-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 _bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-white px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all font-bold tracking-wide transform hover:-translate-y-1 w-full sm:w-auto justify-center"
            >
              <Download size={20} />
              Export PDF
            </button>
          </div>
          
          <div className="pb-8">
            <div className="shadow-[0_0_50px_rgba(0,0,0,0.5)] mx-auto overflow-hidden rounded-xl ring-1 ring-white/20 max-w-[21cm] w-full bg-white transition-all hover:shadow-[0_0_60px_rgba(168,85,247,0.15)] group relative">
              <div className="absolute inset-0 _bg-gradient-to-r from-purple-500/5 to-indigo-500/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity print:hidden"></div>
              <CVPreview ref={componentRef} />
            </div>
          </div>
        </div>
      </div>
    </CVProvider>
  );
}

export default App;
