
import React, { useState } from 'react';
import { CLASSES, SUBJECTS_BY_CLASS, DEFAULT_BLUEPRINT } from './constants';
import { ExamConfig, QuestionPaper } from './types';
import { generateExamPaper } from './geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paper, setPaper] = useState<QuestionPaper | null>(null);
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  const [config, setConfig] = useState<ExamConfig>({
    classLevel: '10',
    subject: 'mathematics',
    examType: 'Annual Board Exam',
    selectedChapters: [],
    difficulty: 'Moderate',
    schoolName: 'GLOBAL ACADEMY OF EXCELLENCE',
    timeAllowed: '3 Hours',
    maxMarks: 80,
    sections: [...DEFAULT_BLUEPRINT],
    paperSet: 'A'
  });

  const currentSubjects = SUBJECTS_BY_CLASS[config.classLevel] || [];
  const selectedSubjectData = currentSubjects.find(s => s.id === config.subject);

  const handleGenerate = async () => {
    if (config.selectedChapters.length === 0) {
      setError("Please select at least one chapter.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await generateExamPaper(config);
      setPaper(result);
      setStep(4);
    } catch (err) {
      setError("AI generation failed. Please refine your blueprint.");
    } finally {
      setLoading(false);
    }
  };

  const toggleChapter = (chapter: string) => {
    setConfig(prev => ({
      ...prev,
      selectedChapters: prev.selectedChapters.includes(chapter)
        ? prev.selectedChapters.filter(c => c !== chapter)
        : [...prev.selectedChapters, chapter]
    }));
  };

  const handleDownloadPdf = () => {
    if (!paper) return;
    const element = document.getElementById('question-paper-container');
    if (!element) return;
    const opt = {
      margin: 10,
      filename: `CBSE_G${paper.classLevel}_${paper.subjectName}_Set${paper.paperSet}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    // @ts-ignore
    window.html2pdf().from(element).set(opt).save();
  };

  const resetApp = () => {
    setStep(1);
    setPaper(null);
    setError(null);
    setShowAnswerKey(false);
  };

  const currentTotalMarks = config.sections.reduce((a, b) => a + (b.count * b.marksPerQuestion), 0);

  const NavItem = ({ s, label, icon }: { s: number, label: string, icon: React.ReactNode }) => (
    <button 
      onClick={() => step >= s && setStep(s as any)}
      className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
        step === s ? 'text-indigo-600 scale-105' : step > s ? 'text-slate-600' : 'text-slate-300 pointer-events-none'
      }`}
    >
      <div className={`p-1.5 rounded-xl transition-all ${step === s ? 'bg-indigo-50 shadow-inner' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-50 glass-panel no-print border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div onClick={resetApp} className="flex items-center gap-3 cursor-pointer group active:scale-95">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg">B</div>
          <div>
            <h1 className="text-xs font-black uppercase tracking-widest text-slate-400">BoardMaster</h1>
            <p className="text-sm font-bold text-slate-900">Class {config.classLevel} • {selectedSubjectData?.name}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {step === 4 && (
            <button onClick={() => setShowAnswerKey(!showAnswerKey)} className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase transition-colors ${showAnswerKey ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
              {showAnswerKey ? 'Show Paper' : 'Answer Key'}
            </button>
          )}
          <div className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 border border-slate-200 self-center uppercase">
            {step}/4
          </div>
        </div>
      </header>

      <div className="no-print h-1.5 w-full flex gap-1 px-4 mt-2 mb-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className={`step-indicator ${step >= i ? 'active' : ''}`} />
        ))}
      </div>

      <main className="flex-grow px-4 pb-24 md:max-w-4xl md:mx-auto w-full slide-in">
        {step === 1 && (
          <div className="space-y-6">
            <div className="py-4">
              <h2 className="text-2xl font-black text-slate-900 leading-tight">Pick your Subject</h2>
              <p className="text-sm font-medium text-slate-500">Academic structure Grade 6 to 10</p>
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {CLASSES.map(cls => (
                <button
                  key={cls}
                  onClick={() => setConfig({ ...config, classLevel: cls, subject: SUBJECTS_BY_CLASS[cls][0].id })}
                  className={`px-6 py-2 rounded-2xl font-black text-sm whitespace-nowrap transition-all border-2 ${
                    config.classLevel === cls 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                    : 'bg-white border-white text-slate-400'
                  }`}
                >
                  Grade {cls}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {currentSubjects.map(subj => (
                <button
                  key={subj.id}
                  onClick={() => setConfig({ ...config, subject: subj.id, selectedChapters: [] })}
                  className={`p-4 rounded-3xl text-left transition-all border-2 relative overflow-hidden ${
                    config.subject === subj.id ? 'bg-white border-indigo-600 shadow-xl' : 'bg-white border-transparent'
                  }`}
                >
                  <div className="text-3xl mb-3">{subj.icon}</div>
                  <div className="font-black text-sm text-slate-900">{subj.name}</div>
                  <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase">NCERT Syllabus</div>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(2)} className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-xl">Configure Details</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="py-4">
              <h2 className="text-2xl font-black text-slate-900">Parameters</h2>
            </div>
            <div className="mobile-card p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase">School Name</label>
                <input type="text" value={config.schoolName} onChange={e => setConfig({...config, schoolName: e.target.value})} className="w-full font-bold p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase">Max Marks</label>
                  <input type="number" value={config.maxMarks} onChange={e => setConfig({...config, maxMarks: parseInt(e.target.value)})} className="w-full font-bold p-4 bg-slate-50 border border-slate-100 rounded-2xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase">Time</label>
                  <select value={config.timeAllowed} onChange={e => setConfig({...config, timeAllowed: e.target.value})} className="w-full font-bold p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                    <option>1 Hour</option><option>2 Hours</option><option>3 Hours</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase">Chapters</label>
              <div className="flex flex-wrap gap-2">
                {selectedSubjectData?.chapters.map(chapter => (
                  <button key={chapter} onClick={() => toggleChapter(chapter)} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border-2 ${config.selectedChapters.includes(chapter) ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-white text-slate-600'}`}>{chapter}</button>
                ))}
              </div>
            </div>
            <button onClick={() => setStep(3)} className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-xl">Next: Blueprint</button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="py-4 flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-black text-slate-900">Blueprint</h2>
              </div>
              <div className={`px-4 py-2 rounded-2xl font-black text-lg ${currentTotalMarks !== config.maxMarks ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>
                {currentTotalMarks}/{config.maxMarks}
              </div>
            </div>
            <div className="space-y-3">
              {config.sections.map((sec, idx) => (
                <div key={sec.id} className="mobile-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center font-black text-indigo-600">{sec.id}</div>
                    <div className="font-bold text-sm">{sec.name} ({sec.marksPerQuestion}M)</div>
                  </div>
                  <div className="flex items-center bg-slate-50 rounded-xl border border-slate-100 p-1">
                    <button onClick={() => {
                      const n = [...config.sections];
                      n[idx].count = Math.max(0, n[idx].count - 1);
                      setConfig({...config, sections: n});
                    }} className="w-8 h-8 font-bold">-</button>
                    <input type="number" value={sec.count} readOnly className="w-8 text-center bg-transparent font-black" />
                    <button onClick={() => {
                      const n = [...config.sections];
                      n[idx].count += 1;
                      setConfig({...config, sections: n});
                    }} className="w-8 h-8 font-bold">+</button>
                  </div>
                </div>
              ))}
            </div>
            <button disabled={loading || currentTotalMarks !== config.maxMarks} onClick={handleGenerate} className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3">
              {loading ? 'Generating...' : 'Generate Paper & Answer Key'}
            </button>
            {error && <p className="text-center text-rose-500 font-bold text-xs">{error}</p>}
          </div>
        )}

        {step === 4 && paper && (
          <div className="space-y-6 pt-4 pb-12">
             <div className="overflow-x-auto bg-slate-900 p-2 sm:p-8 rounded-[32px] no-print">
               <div id="question-paper-container" className="bg-white p-6 sm:p-12 shadow-2xl relative border border-slate-300 min-h-[11in] w-full max-w-[210mm] text-slate-900 mx-auto">
                
                {/* PAGE 1: QUESTION PAPER */}
                {!showAnswerKey ? (
                  <div className="relative z-10 space-y-8">
                    <div className="flex justify-between items-start text-[12px] font-bold">
                      <div className="border border-slate-900 px-3 py-1.5 w-40 text-center uppercase">Roll No: _ _ _ _ _</div>
                      <div className="text-right uppercase">
                         <p className="font-black text-xl italic leading-none">SET {paper.paperSet}</p>
                         <p className="text-[10px] bg-slate-900 text-white px-2 py-0.5 inline-block mt-1">Code {paper.subjectCode}</p>
                      </div>
                    </div>

                    <div className="text-center space-y-2 border-b-2 border-slate-900 pb-6">
                      <h3 className="academic-font text-2xl font-black uppercase">{paper.schoolName}</h3>
                      <h4 className="text-sm font-bold opacity-60 uppercase">Session 2024-25</h4>
                      <div className="flex justify-center gap-4 text-[10px] font-black pt-2 uppercase">
                        <span className="px-4 border-x border-slate-900">{paper.subjectName}</span>
                        <span className="px-4 border-x border-slate-900">Class {paper.classLevel}</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-black mt-4 border-t pt-2 uppercase">
                        <span>Time: {paper.timeAllowed}</span>
                        <span>Marks: {paper.maxMarks}</span>
                      </div>
                    </div>

                    <div className="border border-slate-900 p-4 text-[11px] leading-relaxed bg-slate-50/20">
                      <h5 className="font-black uppercase underline mb-2">Instructions:</h5>
                      <ul className="list-decimal space-y-1 ml-4">
                        {paper.instructions.map((ins, i) => <li key={i}>{ins}</li>)}
                      </ul>
                    </div>

                    <div className="space-y-10">
                      {paper.sections.map((section, sIdx) => (
                        <div key={sIdx} className="space-y-6">
                          <div className="text-center">
                             <h6 className="inline-block border-y border-slate-900 font-black text-sm px-8 py-1 uppercase tracking-widest">{section.name}</h6>
                          </div>
                          <div className="space-y-6">
                            {section.questions.map((q, qIdx) => (
                              <div key={q.id} className="relative flex justify-between gap-4 break-inside-avoid">
                                <div className="flex gap-4">
                                  <span className="font-black text-[14px]">{qIdx + 1}.</span>
                                  <div className="space-y-4">
                                    <p className="text-[14px] font-medium leading-relaxed">{q.text}</p>
                                    {q.options && (
                                      <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                                        {q.options.map((opt, oIdx) => (
                                          <div key={oIdx} className="text-[13px]">({String.fromCharCode(97 + oIdx)}) {opt}</div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <div className="text-[13px] font-black">[{q.marks}M]</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* PAGE 2: ANSWER KEY / MARKING SCHEME */
                  <div className="relative z-10 space-y-8">
                    <div className="text-center border-b-2 border-slate-900 pb-4">
                      <h3 className="academic-font text-xl font-black uppercase">MARKING SCHEME / ANSWER KEY</h3>
                      <p className="text-[10px] font-bold uppercase">{paper.subjectName} - Set {paper.paperSet}</p>
                    </div>
                    
                    <div className="space-y-8">
                      {paper.sections.map((section, sIdx) => (
                        <div key={sIdx} className="space-y-4">
                          <h6 className="font-black text-xs uppercase bg-slate-100 p-2">{section.name} Solution</h6>
                          <div className="space-y-6">
                            {section.questions.map((q, qIdx) => (
                              <div key={q.id} className="text-[13px] border-l-2 border-indigo-200 pl-4 py-1">
                                <div className="font-black mb-1">Q{qIdx + 1} ({q.marks}M)</div>
                                <div className="font-bold text-indigo-600">Ans: {q.correctAnswer}</div>
                                <div className="mt-1 text-slate-500 italic">Scheme: {q.markingScheme}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-4 no-print">
              <button onClick={() => setStep(3)} className="flex-1 bg-white border font-black py-4 rounded-2xl">Edit Setup</button>
              <button onClick={handleDownloadPdf} className="flex-1 bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl">Download PDF</button>
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t px-4 no-print sm:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex h-16 items-center justify-between">
          <NavItem s={1} label="Sub" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" /></svg>} />
          <NavItem s={2} label="Cfg" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>} />
          <NavItem s={3} label="Print" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>} />
          <NavItem s={4} label="Final" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
        </div>
      </footer>
    </div>
  );
};

export default App;
