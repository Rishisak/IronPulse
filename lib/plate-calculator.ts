export interface PlateConfig {
    weight: number;
    color: string;
}

export const AVAILABLE_PLATES: PlateConfig[] = [
    { weight: 45, color: "bg-red-600" },
    { weight: 35, color: "bg-blue-600" },
    { weight: 25, color: "bg-yellow-500" },
    { weight: 10, color: "bg-green-600" },
    { weight: 5, color: "bg-white" },
    { weight: 2.5, color: "bg-gray-400" },
];

export const calculatePlates = (targetWeight: number, barWeight = 45): { plates: number[], remaining: number } => {
    if (targetWeight <= barWeight) return { plates: [], remaining: 0 };

    let weightPerSide = (targetWeight - barWeight) / 2;
    const plates: number[] = [];

    AVAILABLE_PLATES.forEach((plate) => {
        while (weightPerSide >= plate.weight) {
            plates.push(plate.weight);
            weightPerSide -= plate.weight;
        }
    });

    return { plates, remaining: weightPerSide * 2 }; // Remaining total weight (both sides)
};
