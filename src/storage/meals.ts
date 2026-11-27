import AsycnStorage from '@react-native-async-storage/async-storage';

export type Meal = {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    createdAt: string;
}

const MEALS_KEY = 'meals';

export const getMeals = async (): Promise<Meal[]> => {
    const data = await AsycnStorage.getItem(MEALS_KEY);
    return data ? JSON.parse(data) : [];
}

export const addMeal = async (meal: Omit<Meal, 'id' | 'createdAt'>): Promise<Meal> => {
    const meals = await getMeals();
    const newMeal: Meal = {
        ...meal,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
    };

    await AsycnStorage.setItem(MEALS_KEY, JSON.stringify([newMeal, ...meals]));
    return newMeal;
}