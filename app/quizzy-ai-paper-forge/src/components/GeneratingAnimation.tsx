import React, { useState, useEffect, useMemo } from 'react';
import {
  Brain,
  FileText,
  Sparkles,
  CheckCircle,
  Zap,
  Stars,
  BookOpen,
  PenTool,
  Target,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface GeneratingAnimationProps {
  isGenerating: boolean;
  currentStep?: string;
}

const STEPS = [
  { text: 'Analyzing syllabus content', icon: BookOpen, color: 'text-sky-400' },
  { text: 'Processing unit weightages', icon: Target, color: 'text-emerald-400' },
  { text: 'AI crafting intelligent questions', icon: Brain, color: 'text-violet-400' },
  { text: 'Applying Bloom & difficulty levels', icon: Zap, color: 'text-amber-400' },
  { text: 'Formatting exam paper structure', icon: PenTool, color: 'text-indigo-400' },
  { text: 'Finalizing question paper', icon: CheckCircle, color: 'text-teal-400' },
];

export function GeneratingAnimation({
  isGenerating,
  currentStep,
}: GeneratingAnimationProps) {
  const [dots, setDots] = useState('');
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Stable particle layout so particles never jump between re-renders
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 96}%`,
        top: `${(i * 53 + 7) % 92}%`,
        size: 3 + (i % 4) * 2,
        delay: `${(i * 0.35).toFixed(2)}s`,
        duration: `${3.5 + (i % 5) * 0.9}s`,
      })),
    []
  );

  useEffect(() => {
    if (!isGenerating) {
      setProgress(0);
      setStepIndex(0);
      setDots('');
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dotsInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 450);

    // Smooth asymptotic progress — approaches 94% gracefully while AI works
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 94) return 94;
        const remaining = 95 - prev;
        return Math.min(94, prev + remaining * 0.06 + Math.random() * 1.2);
      });
    }, 250);

    const stepInterval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % STEPS.length);
    }, 2200);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearInterval(dotsInterval);
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [isGenerating]);

  if (!isGenerating) return null;

  const activeStep = STEPS[stepIndex];
  const StepIcon = activeStep.icon;

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center px-4"
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(56,189,248,0.18), transparent 45%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.22), transparent 45%), rgba(10, 15, 29, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      role="status"
      aria-live="polite"
    >
      {/* Floating ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-white/25 animate-float"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      <Card className="w-full max-w-md bg-slate-900/70 backdrop-blur-2xl border border-white/15 shadow-2xl animate-scale-in relative overflow-hidden">
        <CardContent className="p-7 sm:p-9 text-center space-y-6">
          {/* AI Brain Orb with orbital rings */}
          <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 via-violet-500 to-pink-500 blur-2xl opacity-50 animate-pulse" />
            <div
              className="absolute inset-0 rounded-full border border-dashed border-cyan-300/40 animate-spin"
              style={{ animationDuration: '9s' }}
            />
            <div
              className="absolute inset-2 rounded-full border border-violet-300/40 animate-spin"
              style={{ animationDuration: '6s', animationDirection: 'reverse' }}
            />
            <div className="relative bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-600 rounded-full p-5 shadow-xl shadow-indigo-500/30">
              <Brain className="w-11 h-11 text-white" />
            </div>
            <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-amber-300 animate-pulse" />
            <Stars
              className="absolute -bottom-1 -left-1 w-5 h-5 text-cyan-300 animate-pulse"
              style={{ animationDelay: '0.6s' }}
            />
          </div>

          {/* Title & Step indicator */}
          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 bg-clip-text text-transparent">
              Crafting Your Question Paper
            </h3>
            <div className="flex items-center justify-center gap-2.5 px-4 py-3 bg-white/5 rounded-xl border border-white/10 min-h-[48px]">
              <StepIcon className={`w-4 h-4 shrink-0 ${activeStep.color}`} />
              <p className="text-sm text-white/90 font-medium">
                {currentStep && currentStep !== 'Generating questions...'
                  ? currentStep
                  : activeStep.text}
                <span className="inline-block w-5 text-left">{dots}</span>
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 transition-all duration-300 ease-out"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-xs text-white/60">
              <span>{Math.round(progress)}% complete</span>
              <span>Usually takes 5–15s</span>
            </div>
          </div>

          {/* Stage badges */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            {[
              { label: 'Syllabus', icon: FileText, color: 'text-sky-400', active: stepIndex <= 1 },
              { label: 'AI Engine', icon: Brain, color: 'text-violet-400', active: stepIndex >= 2 && stepIndex <= 3 },
              { label: 'Paper', icon: CheckCircle, color: 'text-emerald-400', active: stepIndex >= 4 },
            ].map(({ label, icon: Icon, color, active }) => (
              <div
                key={label}
                className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all duration-500 ${
                  active
                    ? 'bg-white/10 border-white/25 scale-[1.03]'
                    : 'bg-white/[0.03] border-white/10 opacity-60'
                }`}
              >
                <Icon className={`w-5 h-5 ${color}`} />
                <span className="text-[11px] text-white/80 font-medium">{label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
