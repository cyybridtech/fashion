import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MeasurementInput from './MeasurementInput';
import Visualizer3D from './Visualizer3D';
import { initialMeasurements, MeasurementData } from './templates';
import { gradePattern } from './grading';
import { autoGradeWithAI } from './aiService';
import { exportToDXF } from './exportUtils';
import { Ruler, Scissors, Layers, Box, Download, Cpu, ChevronRight, ChevronLeft } from 'lucide-react';

const steps = [
  { id: 'measurements', title: 'Measurements', icon: Ruler },
  { id: 'design', title: 'Pattern Design', icon: Scissors },
  { id: 'visualize', title: '3D Preview', icon: Box },
  { id: 'export', title: 'Final Export', icon: Download },
];

const PatternMakerApp: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [measurements, setMeasurements] = useState<MeasurementData>(initialMeasurements);
  const [isAIScaling, setIsAIScaling] = useState(false);
  const [garmentType, setGarmentType] = useState<'tshirt' | 'skirt'>('tshirt');

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const handleBack = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const handleAIScale = async () => {
    setIsAIScaling(true);
    const scaled = await autoGradeWithAI(measurements);
    setMeasurements(scaled);
    setIsAIScaling(false);
  };

  const handleExport = () => {
    const pattern = gradePattern(garmentType, measurements);
    exportToDXF(pattern, `${garmentType}-pattern.dxf`);
  };

  return (
    <div className="max-w-6xl mx-auto bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
      {/* Header / Stepper */}
      <div className="bg-slate-950/50 border-b border-white/5 p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter">
              Digital <span className="text-indigo-500">Atelier</span>
            </h1>
            <p className="text-slate-400 text-xs font-mono uppercase tracking-widest mt-1">
              AI-Powered Pattern Engineering v1.0
            </p>
          </div>

          <div className="flex items-center gap-2">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                    index === currentStep
                      ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]'
                      : index < currentStep
                        ? 'text-emerald-400'
                        : 'text-slate-500'
                  }`}
                >
                  <step.icon className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-tight hidden sm:inline">{step.title}</span>
                </div>
                {index < steps.length - 1 && <div className="h-px w-4 bg-white/10" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        {/* Sidebar / Controls */}
        <div className="lg:col-span-4 border-r border-white/5 p-8 bg-slate-950/20">
          <AnimatePresence mode="wait">
            {currentStep === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">Body Specs</h3>
                  <p className="text-xs text-slate-400">Precision measurements for a perfect fit.</p>
                </div>

                <MeasurementInput
                  values={measurements}
                  onChange={setMeasurements}
                />

                <button
                  onClick={handleAIScale}
                  disabled={isAIScaling}
                  className="w-full group relative overflow-hidden bg-gradient-to-r from-indigo-600 to-violet-600 p-px rounded-2xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                >
                  <div className="bg-slate-900/90 group-hover:bg-transparent px-6 py-4 rounded-2xl flex items-center justify-center gap-3 transition-colors">
                    <Cpu className={`h-5 w-5 ${isAIScaling ? 'animate-spin' : 'text-indigo-400 group-hover:text-white'}`} />
                    <span className="text-xs font-black text-white uppercase tracking-widest">
                      {isAIScaling ? 'AI Scaling...' : 'Auto-Scale (AI)'}
                    </span>
                  </div>
                </button>
              </motion.div>
            )}

            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">Garment Config</h3>
                  <p className="text-xs text-slate-400">Select base template and adjust style lines.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {(['tshirt', 'skirt'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setGarmentType(type)}
                      className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-4 ${
                        garmentType === type
                          ? 'bg-indigo-600/10 border-indigo-500 text-white'
                          : 'bg-slate-900 border-white/5 text-slate-500 hover:border-white/20'
                      }`}
                    >
                      <Layers className="h-8 w-8" />
                      <span className="text-xs font-bold uppercase tracking-widest">{type}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep >= 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">Real-time Simulation</h3>
                  <p className="text-xs text-slate-400">Iterate on design with live 3D draping.</p>
                </div>

                <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
                  <div className="flex items-center gap-3 text-emerald-400 mb-2">
                    <Box className="h-4 w-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Active Simulation</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
                    Physics Engine: Cannon-es<br/>
                    Constraint: Body Contact<br/>
                    Friction: 0.3 | Gravity: -9.8
                  </p>
                </div>

                {currentStep === 3 && (
                  <button
                    onClick={handleExport}
                    className="w-full bg-white text-slate-950 px-6 py-4 rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-indigo-50 active:scale-95"
                  >
                    <Download className="h-5 w-5" />
                    <span className="text-xs font-black uppercase tracking-widest">Export DXF Pattern</span>
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-12 flex items-center justify-between gap-4">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="p-4 bg-slate-900 border border-white/5 text-slate-400 rounded-2xl disabled:opacity-20 hover:text-white transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentStep === steps.length - 1}
              className="flex-1 bg-slate-800 border border-white/10 text-white font-bold text-xs uppercase tracking-widest py-5 rounded-2xl hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              Next Phase <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3D Viewport */}
        <div className="lg:col-span-8 bg-[#0a0a0c] relative min-h-[500px]">
          <div className="absolute top-6 left-6 z-10 flex items-center gap-3">
            <div className="bg-indigo-600/20 border border-indigo-500/30 px-3 py-1 rounded-full backdrop-blur-md">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Viewport: 3D View</span>
            </div>
            <div className="bg-slate-950/50 border border-white/10 px-3 py-1 rounded-full backdrop-blur-md">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">FPS: 60</span>
            </div>
          </div>

          <Visualizer3D
            measurements={measurements}
            garmentType={garmentType}
            showPatternOnly={currentStep === 1}
          />
        </div>
      </div>
    </div>
  );
};

export default PatternMakerApp;
