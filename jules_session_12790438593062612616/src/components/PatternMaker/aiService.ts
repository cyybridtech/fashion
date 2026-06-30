import { MeasurementData } from './templates';

export const autoGradeWithAI = async (current: MeasurementData): Promise<MeasurementData> => {
  await new Promise(resolve => setTimeout(resolve, 1500));

  const isDefault = current.bust === 92 && current.waist === 72 && current.hips === 98;

  if (isDefault) {
    const ratio = current.height / 170;
    return {
      ...current,
      bust: Math.round(92 * ratio),
      waist: Math.round(72 * ratio),
      hips: Math.round(98 * ratio),
      shoulderWidth: Math.round(40 * ratio),
    };
  }

  return {
    ...current,
    bust: current.bust + (Math.random() > 0.5 ? 1 : -1),
    waist: current.waist + (Math.random() > 0.5 ? 1 : -1),
  };
};
