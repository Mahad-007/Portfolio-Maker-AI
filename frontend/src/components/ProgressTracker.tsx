import { motion } from 'framer-motion';
import { FileText, Sparkles, Hammer, Package, CheckCircle, Loader2 } from 'lucide-react';

export type ProgressStep = 'parsing' | 'extracting' | 'generating' | 'building' | 'complete';

interface ProgressTrackerProps {
  currentStep: ProgressStep;
  progress: number;
  message: string;
  fileName?: string;
}

const steps = [
  {
    id: 'parsing' as const,
    title: 'Parsing Resume',
    description: 'Extracting text from your document',
    icon: FileText,
    color: 'text-blue-400',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    id: 'extracting' as const,
    title: 'AI Extraction',
    description: 'Using Gemini AI to analyze your resume',
    icon: Sparkles,
    color: 'text-purple-400',
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    id: 'generating' as const,
    title: 'Generating Portfolio',
    description: 'Creating your personalized portfolio',
    icon: Hammer,
    color: 'text-orange-400',
    gradient: 'from-orange-500 to-red-600',
  },
  {
    id: 'building' as const,
    title: 'Building Assets',
    description: 'Compiling and optimizing files',
    icon: Package,
    color: 'text-green-400',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    id: 'complete' as const,
    title: 'Complete',
    description: 'Your portfolio is ready!',
    icon: CheckCircle,
    color: 'text-cyan-400',
    gradient: 'from-cyan-500 to-blue-600',
  },
];

export default function ProgressTracker({
  currentStep,
  progress,
  message,
  fileName,
}: ProgressTrackerProps) {
  const currentStepIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <div className="w-full max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-2xl p-8 space-y-8"
      >
        {fileName && (
          <div className="text-center pb-4 border-b border-white/10">
            <p className="text-gray-400 text-sm">Processing</p>
            <p className="text-white font-semibold mt-1">{fileName}</p>
          </div>
        )}

        <div className="space-y-6">
          {steps.map((step, index) => {
            const isActive = index === currentStepIndex;
            const isCompleted = index < currentStepIndex;
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div
                  className={`
                  flex items-center space-x-4 p-4 rounded-xl transition-all duration-300
                  ${isActive
                      ? 'bg-white/10 border border-white/20 shadow-lg'
                      : isCompleted
                      ? 'bg-white/5'
                      : 'opacity-50'
                    }
                `}
                >
                  <div className="relative flex-shrink-0">
                    <div
                      className={`
                      w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                      ${isCompleted
                          ? 'bg-green-500/20'
                          : isActive
                          ? `bg-gradient-to-br ${step.gradient}`
                          : 'bg-white/5'
                        }
                    `}
                    >
                      {isActive ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        >
                          <Loader2 className={`w-6 h-6 ${step.color}`} />
                        </motion.div>
                      ) : isCompleted ? (
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      ) : (
                        <Icon className={`w-6 h-6 ${step.color}`} />
                      )}
                    </div>

                    {isActive && (
                      <motion.div
                        className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.gradient} opacity-30`}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </div>

                  <div className="flex-1">
                    <h4 className="font-semibold text-white">{step.title}</h4>
                    <p className="text-sm text-gray-400 mt-1">
                      {isActive ? message : step.description}
                    </p>
                  </div>

                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </motion.div>
                  )}
                </div>

                {index < steps.length - 1 && (
                  <div className="ml-6 mt-2 mb-2">
                    <div className="w-0.5 h-6 bg-white/10 relative overflow-hidden">
                      {isCompleted && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: '100%' }}
                          className="absolute inset-0 bg-green-400"
                        />
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="pt-6 border-t border-white/10">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-400">Overall Progress</span>
            <span className="text-white font-semibold">{progress}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
