
export enum Screen {
  Welcome,
  Chat,
  Profile,
  Activity,
  Plans,
  Progress,
  Settings,
}

export interface User {
  name: string | null;
  height: number | null; // in cm
  weight: number | null; // in kg
  bmi: number | null;
  goals: {
    steps: number;
    calories: number;
  };
}

export interface Transcript {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}
