import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { diagnoseFaultWithGemini } from '../services/geminiService';

const FaultDiagnostics: React.FC = () => {
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDiagnose = async () => {
    if (!description && !image) return;
    setLoading(true);
    setDiagnosis(null);
    try {
      const base64Data = image ? image.split(',')[1] : undefined;
      const result = await diagnoseFaultWithGemini(description, base64Data);
      setDiagnosis(result);
    } catch (error) {
      setDiagnosis("An error occurred during diagnosis. Please ensure API keys are configured.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 shadow-lg h-auto min-h-[400px]">
       <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-orange-900/50 flex items-center justify-center mr-3 border border-orange-500/30">
          <i className="fa-solid fa-car-battery text-electric-orange"></i>
        </div>
        <h2 className="text-xl font-bold text-white">AI Fault Diagnostics</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Describe the Problem</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="E.g., Engine making a knocking sound at high RPM, check engine light is flashing..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-1 focus:ring-electric-orange focus:border-electric-orange focus:outline-none min-h-[100px]"
          />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Upload Image (Optional)</label>
            <div className="flex items-center space-x-3">
                <label className="cursor-pointer bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-sm text-white transition-colors">
                    <i className="fa-solid fa-camera mr-2"></i> Choose Image
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
                {image && <span className="text-green-400 text-sm"><i className="fa-solid fa-check"></i> Image attached</span>}
            </div>
        </div>

        <button
          onClick={handleDiagnose}
          disabled={loading || (!description && !image)}
          className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-3 rounded-lg shadow-lg disabled:opacity-50 transition-all"
        >
          {loading ? <i className="fa-solid fa-gear fa-spin"></i> : 'Diagnose & Repair'}
        </button>

        {diagnosis && (
          <div className="bg-slate-900 rounded-lg p-5 border border-slate-700 mt-4 text-sm text-gray-300 max-h-96 overflow-y-auto">
            <ReactMarkdown
                components={{
                    h1: ({node, ...props}) => <h3 className="text-xl font-bold text-white mb-2" {...props} />,
                    h2: ({node, ...props}) => <h4 className="text-lg font-bold text-electric-orange mb-2 mt-4" {...props} />,
                    h3: ({node, ...props}) => <h5 className="text-md font-bold text-white mb-1 mt-3" {...props} />,
                    ul: ({node, ...props}) => <ul className="list-disc list-inside space-y-1 ml-2" {...props} />,
                    ol: ({node, ...props}) => <ol className="list-decimal list-inside space-y-1 ml-2" {...props} />,
                    strong: ({node, ...props}) => <span className="text-electric-blue font-bold" {...props} />
                }}
            >
                {diagnosis}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default FaultDiagnostics;