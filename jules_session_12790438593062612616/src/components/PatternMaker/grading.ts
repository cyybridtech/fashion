import { MeasurementData, tshirtTemplate, skirtTemplate, GarmentTemplate } from './templates';

export const gradePattern = (type: 'tshirt' | 'skirt', measurements: MeasurementData): GarmentTemplate => {
  const baseTemplate = type === 'tshirt' ? tshirtTemplate : skirtTemplate;

  const widthScale = measurements.bust / 92;
  const heightScale = measurements.height / 170;
  const waistScale = measurements.waist / 72;
  const hipsScale = measurements.hips / 98;
  const shoulderScale = measurements.shoulderWidth / 40;

  return {
    ...baseTemplate,
    pieces: baseTemplate.pieces.map(piece => ({
      ...piece,
      points: piece.points.map(([x, y]) => {
        let newX = x;
        let newY = y;

        if (type === 'tshirt') {
           newX = x * widthScale * shoulderScale;
           newY = y * heightScale;
        } else if (type === 'skirt') {
           newX = x * waistScale;
           if (y < -20) newX = x * hipsScale;
           newY = y * heightScale;
        }

        return [newX, newY];
      })
    }))
  };
};
