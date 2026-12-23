import React, { useState, useEffect, useRef } from 'react';
import { LifeEventRecord, EventCategory } from '../types';
import { 
  Sparkles, 
  Mic, 
  MicOff, 
  Loader2, 
  Image as ImageIcon, 
  Lightbulb, 
  Check, 
  FileCode, 
  ShieldCheck,
  Terminal,
  Award,
  Code2,
  Users
} from 'lucide-react';

interface EventLoggerProps {
  onRecordCreated: (newRecord: LifeEventRecord) => void;
}

export const EventLogger: React.FC<EventLoggerProps> = ({ onRecordCreated }) => {
  const [rawInput, setRawInput] = useState('');
  const [category, setCategory] = useState<EventCategory>('Academic Labs & Coursework');
  const [includeImage, setIncludeImage] = useState(false);
  const [imagePath, setImagePath] = useState('image/');
  const [customFilename, setCustomFilename] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Speech Recognition
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setRawInput((prev) => (prev ? prev + ' ' : '') + transcript);
      };

      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);
      recognitionRef.current = recognition;
    }
  }, []);

  const toggleRecording = () => {
    if (!speechSupported || !recognitionRef.current) return;
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleTemplate = (text: string, cat: EventCategory, filename = '') => {
    setRawInput(text);
    setCategory(cat);
    if (filename) setCustomFilename(filename);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawInput.trim()) {
      setErrorMsg('Please enter your project, lab, or certification notes first.');
      return;
    }

    setIsGenerating(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/transform-event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawInput,
          category,
          includeImage,
          imagePath: includeImage ? imagePath : '',
          customFilename: customFilename.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || data.error || 'Failed to transform event');
      }

      const generated = data.data;
      const newRecord: LifeEventRecord = {
        id: `rec-${Date.now()}`,
        createdAt: new Date().toISOString(),
        rawInput,
        title: generated.title,
        slug: generated.slug,
        filename: generated.filename,
        badge: generated.badge || 'Technical Project',
        subtitle: generated.subtitle || '',
        dateStr: generated.dateStr || '2026',
        institution: generated.institution || 'Tulsa Community College',
        category,
        overview: generated.overview || '',
        coreInnovation: generated.coreInnovation,
        stats: generated.stats || [],
        problemBullets: generated.problemBullets || [],
        phases: generated.phases || [],
        outcomes: generated.outcomes || [],
        keywords: generated.keywords || [],
        indexCardSummary: generated.indexCardSummary || generated.subtitle,
        metrics: generated.metrics || [],
        fourLenses: generated.fourLenses || {
          itSupport: [],
          software: [],
          dataAi: [],
          clientLeadership: []
        },
        standaloneHtml: generated.standaloneHtml,
        indexCardHtmlCol6: generated.indexCardHtmlCol6,
        indexCardHtmlCol4: generated.indexCardHtmlCol4,
        includeImage,
        imagePath: includeImage ? imagePath : undefined,
        recruiterTip: generated.recruiterTip,
      };

      onRecordCreated(newRecord);
      setRawInput('');
      setCustomFilename('');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error communicating with AI engine. Please retry.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-[#f9fafb] border border-gray-200 rounded-[28px] shadow-sm p-6 sm:p-7 mb-8 text-gray-800 transition-all hover:border-gray-300">
      
      {/* Header and Rules Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200">
              <Sparkles className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight">
              Log Life Event $\to$ Instant HTML Page & Resume Bullets
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Speak into your mic or paste notes. Automatically creates your <strong className="text-indigo-600">www.mjnyamdavaa.com</strong> Bento Card + standalone detail page.
          </p>
        </div>

        {/* Protection badges */}
        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ebf1ec] text-[#2b4434] border border-[#d2ded4] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#41684e]" />
            Zero Fake Metrics
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold">
            Safe No-Image Fallback
          </span>
        </div>
      </div>



      {/* Main Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Category Pill Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {(
            [
              'Academic Labs & Coursework',
              'Certifications & Credentials',
              'Technical Projects & Code',
              'Campus & Work Experience',
              'Research & Design',
            ] as EventCategory[]
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full font-semibold whitespace-nowrap transition-all cursor-pointer ${
                category === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Textarea with Microphone */}
        <div className="relative">
          <textarea
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="Type or dictate what you accomplished... (e.g. 'Completed lab on Linux file permissions and shell scripting; solved 5 challenging regex matching problems with 100% test score.')"
            rows={3}
            className="w-full bg-white text-gray-900 placeholder-gray-400 rounded-2xl p-4 pr-12 border border-gray-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 text-sm leading-relaxed shadow-xs"
          />

          {speechSupported && (
            <button
              type="button"
              onClick={toggleRecording}
              className={`absolute right-3.5 top-3.5 p-2 rounded-xl transition-all cursor-pointer ${
                isRecording
                  ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/30'
                  : 'bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200'
              }`}
              title={isRecording ? 'Stop voice recording' : 'Dictate voice memo'}
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Safe Asset & Filename Settings */}
        <div className="grid sm:grid-cols-2 gap-3 pt-1">
          
          {/* Image Toggle (Rule 2) */}
          <div className="p-3.5 rounded-2xl bg-white border border-gray-200 flex flex-col justify-center shadow-xs">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-700">
              <input
                type="checkbox"
                checked={includeImage}
                onChange={(e) => setIncludeImage(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-0 cursor-pointer"
              />
              <span className="flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-indigo-600" />
                Include Hero Image? (Uncheck for safe text layout)
              </span>
            </label>

            {includeImage && (
              <div className="mt-2.5">
                <input
                  type="text"
                  value={imagePath}
                  onChange={(e) => setImagePath(e.target.value)}
                  placeholder="e.g. image/bridge.png or image/cafe.jpg"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs text-gray-800 font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>
            )}
          </div>

          {/* Custom Filename */}
          <div className="p-3.5 rounded-2xl bg-white border border-gray-200 flex flex-col justify-center shadow-xs">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
              <FileCode className="w-3.5 h-3.5 text-indigo-600" />
              <span>Target HTML Filename (optional):</span>
            </div>
            <input
              type="text"
              value={customFilename}
              onChange={(e) => setCustomFilename(e.target.value)}
              placeholder="e.g. unix-shell-lab (saves as unix-shell-lab.html)"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs text-gray-800 font-mono focus:outline-none focus:border-indigo-500"
            />
          </div>

        </div>

        {errorMsg && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-xs font-medium">
            {errorMsg}
          </div>
        )}

        {/* Action Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="text-xs text-gray-500">
            Builds matching <strong className="text-indigo-600 font-mono">.html</strong> file for your GitHub root + <strong className="text-gray-700">index.html</strong> card snippet.
          </div>

          <button
            type="submit"
            disabled={isGenerating || !rawInput.trim()}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-md shadow-indigo-600/25 disabled:opacity-50 transition-all cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating www.mjnyamdavaa.com Page...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate for www.mjnyamdavaa.com</span>
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
};
