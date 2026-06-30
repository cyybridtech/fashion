export interface MeasurementData {
  bust: number;
  waist: number;
  hips: number;
  height: number;
  shoulderWidth: number;
}

export const initialMeasurements: MeasurementData = {
  bust: 92,
  waist: 72,
  hips: 98,
  height: 170,
  shoulderWidth: 40,
};

export interface PatternPiece {
  id: string;
  points: [number, number][];
  position: [number, number, number];
  rotation: [number, number, number];
}

export interface GarmentTemplate {
  name: string;
  pieces: PatternPiece[];
}

export const tshirtTemplate: GarmentTemplate = {
  name: 'T-Shirt',
  pieces: [
    {
      id: 'front',
      points: [
        [-20, 0], [20, 0], [20, 40], [10, 50], [-10, 50], [-20, 40]
      ],
      position: [0, 0, 15],
      rotation: [0, 0, 0]
    },
    {
      id: 'back',
      points: [
        [-20, 0], [20, 0], [20, 40], [10, 50], [-10, 50], [-20, 40]
      ],
      position: [0, 0, -15],
      rotation: [0, Math.PI, 0]
    }
  ]
};

export const skirtTemplate: GarmentTemplate = {
  name: 'Skirt',
  pieces: [
    {
      id: 'skirt-front',
      points: [
        [-15, 0], [15, 0], [25, -40], [-25, -40]
      ],
      position: [0, -20, 10],
      rotation: [0, 0, 0]
    },
    {
      id: 'skirt-back',
      points: [
        [-15, 0], [15, 0], [25, -40], [-25, -40]
      ],
      position: [0, -20, -10],
      rotation: [0, Math.PI, 0]
    }
  ]
};
