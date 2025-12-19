import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, CheckCircle } from 'lucide-react';
import { apiService } from '../services/api';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  summary: {
    name: string;
    title: string;
    experienceCount: number;
    projectsCount: number;
    skillsCount: number;
    certificatesCount: number;
  };
}

export default function PreviewModal({ isOpen, onClose, userId, summary }: PreviewModalProps) {
  const previewUrl = apiService.getPreviewUrl(userId);

  const handleDownload = async () => {
    try {
      await apiService.downloadPortfolio(userId);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const handleOpenInNewTab = () => {
    window.open(previewUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className="w-full max-w-6xl h-[90vh] glass-effect rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-gradient-to-r from-blue-600/20 to-cyan-600/20">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold gradient-text">Portfolio Ready!</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Preview and download your generated portfolio
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Summary Stats */}
            <div className="px-6 py-4 bg-white/5 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{summary.name}</h3>
                  <p className="text-gray-400 text-sm">{summary.title}</p>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{summary.experienceCount}</div>
                    <div className="text-gray-400">Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">{summary.projectsCount}</div>
                    <div className="text-gray-400">Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">{summary.skillsCount}</div>
                    <div className="text-gray-400">Skills</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{summary.certificatesCount}</div>
                    <div className="text-gray-400">Certificates</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview iframe */}
            <div className="flex-1 relative" style={{ height: 'calc(90vh - 220px)' }}>
              <iframe
                src={previewUrl}
                className="w-full h-full border-0"
                title="Portfolio Preview"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between p-6 border-t border-white/10 bg-white/5">
              <p className="text-gray-400 text-sm">
                Your portfolio is ready to download and deploy!
              </p>
              <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpenInNewTab}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold flex items-center space-x-2 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Open in New Tab</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold flex items-center space-x-2 shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-shadow"
                >
                  <Download className="w-5 h-5" />
                  <span>Download ZIP</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
