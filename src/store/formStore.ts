// Zustand chosen for its minimal boilerplate and built-in devtools support.
// It persists form data across React Router navigations without prop-drilling or Context re-renders.
import { create } from 'zustand';
import type { Step1Data, Step2Data, Step3Data } from '@/types';

interface FormStore {
  step1: Partial<Step1Data>;
  step2: Partial<Step2Data>;
  step3: Partial<Step3Data>;
  setStep1: (data: Partial<Step1Data>) => void;
  setStep2: (data: Partial<Step2Data>) => void;
  setStep3: (data: Partial<Step3Data>) => void;
  reset: () => void;
}

const initialStep3: Partial<Step3Data> = { amount: 200, term: 10 };

export const useFormStore = create<FormStore>((set) => ({
  step1: {},
  step2: {},
  step3: initialStep3,
  setStep1: (data) => set((s) => ({ step1: { ...s.step1, ...data } })),
  setStep2: (data) => set((s) => ({ step2: { ...s.step2, ...data } })),
  setStep3: (data) => set((s) => ({ step3: { ...s.step3, ...data } })),
  reset: () => set({ step1: {}, step2: {}, step3: initialStep3 }),
}));
