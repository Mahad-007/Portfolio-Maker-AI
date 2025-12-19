import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';
import FileUpload from '../components/FileUpload';
import ProgressTracker, { ProgressStep } from '../components/ProgressTracker';
import PreviewModal from '../components/PreviewModal';
import { apiService, GenerationResult } from '../services/api';

type UploadState = 'idle' | 'uploading' | 'processing' | 'complete' | 'error';

export default function Upload() {
  const [uploadState, setUploadState] = useState<UploadState>('idle');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState<ProgressStep>('parsing');
  const [progressMessage, setProgressMessage] = useState('');
  const [error, setError] = useState<string>('');
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setError('');
    setUploadState('uploading');
    setUploadProgress(0);
    setCurrentStep('parsing');
    setProgressMessage('Uploading your resume...');

    try {
      // Upload file and generate portfolio
      const generationResult = await apiService.uploadResume(file, (progress) => {
        setUploadProgress(progress);
      });

      // Simulate progress steps for better UX
      // In a real implementation, you'd poll /api/status/:jobId for real-time updates
      setCurrentStep('parsing');
      setProgressMessage('Parsing your resume...');
      await delay(500);

      setCurrentStep('extracting');
      setProgressMessage('Analyzing with AI...');
      setUploadProgress(40);
      await delay(1000);

      setCurrentStep('generating');
      setProgressMessage('Creating your portfolio...');
      setUploadProgress(60);
      await delay(1000);

      setCurrentStep('building');
      setProgressMessage('Building assets...');
      setUploadProgress(80);
      await delay(1000);

      setCurrentStep('complete');
      setProgressMessage('Portfolio generated successfully!');
      setUploadProgress(100);

      setResult(generationResult);
      setUploadState('complete');

      // Auto-open preview after a short delay
      setTimeout(() => {
        setShowPreview(true);
      }, 500);
    } catch (err: any) {
      setUploadState('error');
      setError(err.response?.data?.error?.message || err.message || 'Failed to generate portfolio');
      console.error('Upload error:', err);
    }
  };

  const handleReset = () => {
    setUploadState('idle');
    setSelectedFile(null);
    setUploadProgress(0);
    setCurrentStep('parsing');
    setProgressMessage('');
    setError('');
    setResult(null);
    setShowPreview(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-8 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center space-x-3"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Portfolio Maker</h1>
              <p className="text-gray-400 text-sm">Transform your resume into a stunning portfolio</p>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {uploadState === 'idle' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 className="text-4xl font-bold mb-4">
                    Get Started in <span className="gradient-text">3 Steps</span>
                  </h2>
                  <p className="text-gray-400 text-lg">
                    Upload your resume, let AI work its magic, and download your portfolio website
                  </p>
                </div>

                <FileUpload onFileSelect={handleFileSelect} error={error} />

                <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
                  {[
                    {
                      step: '01',
                      title: 'Upload Resume',
                      description: 'Drop your PDF or DOCX resume file',
                      gradient: 'from-blue-500 to-cyan-600',
                    },
                    {
                      step: '02',
                      title: 'AI Processing',
                      description: 'Gemini AI extracts and structures your data',
                      gradient: 'from-purple-500 to-pink-600',
                    },
                    {
                      step: '03',
                      title: 'Download & Deploy',
                      description: 'Get your portfolio as a ready-to-deploy ZIP',
                      gradient: 'from-orange-500 to-red-600',
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-effect rounded-xl p-6"
                    >
                      <div className={`text-4xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent mb-3`}>
                        {item.step}
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {(uploadState === 'uploading' || uploadState === 'processing') && (
              <motion.div
                key="progress"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2">
                    <span className="gradient-text">Generating Your Portfolio</span>
                  </h2>
                  <p className="text-gray-400">This usually takes 30-60 seconds</p>
                </div>

                <ProgressTracker
                  currentStep={currentStep}
                  progress={uploadProgress}
                  message={progressMessage}
                  fileName={selectedFile?.name}
                />
              </motion.div>
            )}

            {uploadState === 'complete' && result && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center"
                >
                  <Sparkles className="w-12 h-12 text-white" />
                </motion.div>

                <div>
                  <h2 className="text-4xl font-bold mb-3">
                    <span className="gradient-text">Portfolio Created!</span>
                  </h2>
                  <p className="text-gray-400 text-lg">{result.message}</p>
                </div>

                <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-400">{result.summary.experienceCount}</div>
                      <div className="text-gray-400 text-sm mt-1">Experience Entries</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-400">{result.summary.projectsCount}</div>
                      <div className="text-gray-400 text-sm mt-1">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-cyan-400">{result.summary.skillsCount}</div>
                      <div className="text-gray-400 text-sm mt-1">Technologies</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-400">{result.summary.certificatesCount}</div>
                      <div className="text-gray-400 text-sm mt-1">Certificates</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowPreview(true)}
                      className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-shadow"
                    >
                      View Portfolio
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleReset}
                      className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-colors"
                    >
                      Create Another
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}

            {uploadState === 'error' && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-2xl mx-auto"
              >
                <div className="glass-effect rounded-2xl p-8 border border-red-500/30">
                  <div className="flex items-start space-x-4">
                    <AlertCircle className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-red-400 mb-2">Generation Failed</h3>
                      <p className="text-gray-300 mb-6">{error}</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleReset}
                        className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold"
                      >
                        Try Again
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Preview Modal */}
      {result && (
        <PreviewModal
          isOpen={showPreview}
          onClose={() => setShowPreview(false)}
          userId={result.userId}
          summary={result.summary}
        />
      )}
    </div>
  );
}

// Utility function for delays
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
