import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  error?: string;
}

export default function FileUpload({ onFileSelect, disabled, error }: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    disabled,
  });

  const hasError = error || fileRejections.length > 0;
  const errorMessage = error || (fileRejections[0]?.errors[0]?.message);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div
          {...getRootProps()}
          className={`
            relative overflow-hidden rounded-2xl border-2 border-dashed p-12
            transition-all duration-300 cursor-pointer
            ${isDragActive
              ? 'border-blue-400 bg-blue-500/10 scale-105'
              : hasError
              ? 'border-red-400 bg-red-500/10'
              : 'border-white/20 bg-white/5 hover:border-blue-400/50 hover:bg-white/10'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input {...getInputProps()} />

          <div className="flex flex-col items-center justify-center space-y-6">
            <motion.div
              animate={{
                scale: isDragActive ? 1.2 : 1,
                rotate: isDragActive ? 10 : 0,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {hasError ? (
                <AlertCircle className="w-16 h-16 text-red-400" />
              ) : isDragActive ? (
                <FileText className="w-16 h-16 text-blue-400" />
              ) : (
                <Upload className="w-16 h-16 text-gray-400" />
              )}
            </motion.div>

            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">
                {isDragActive ? (
                  <span className="gradient-text">Drop your resume here</span>
                ) : (
                  'Upload Your Resume'
                )}
              </h3>
              <p className="text-gray-400 text-sm">
                Drag and drop your resume, or click to browse
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Supports PDF and DOCX files up to 10MB
              </p>
            </div>

            {!disabled && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-shadow"
              >
                Choose File
              </motion.button>
            )}
          </div>

          {isDragActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-blue-500/5 backdrop-blur-sm pointer-events-none"
            />
          )}
        </div>

        {hasError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start space-x-3"
          >
            <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-red-400 font-semibold">Upload Error</p>
              <p className="text-red-300 text-sm mt-1">{errorMessage}</p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
