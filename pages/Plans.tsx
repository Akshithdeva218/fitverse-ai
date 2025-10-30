
import React from 'react';
import WorkoutCard from '../components/WorkoutCard';
import MealCard from '../components/MealCard';

const Plans: React.FC = () => {
    return (
        <div className="container mx-auto p-4 space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold mb-4">Your Workout Plan</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <WorkoutCard 
                        title="Full Body HIIT" 
                        duration="30 min" 
                        calories="350 kcal" 
                        category="Cardio" 
                        image="https://picsum.photos/400/200?random=1"
                    />
                    <WorkoutCard 
                        title="Morning Yoga" 
                        duration="45 min" 
                        calories="150 kcal" 
                        category="Flexibility"
                        image="https://picsum.photos/400/200?random=2"
                    />
                     <WorkoutCard 
                        title="Strength Training" 
                        duration="60 min" 
                        calories="400 kcal" 
                        category="Muscle Gain"
                        image="https://picsum.photos/400/200?random=3"
                    />
                </div>
            </div>

            <div>
                <h2 className="text-3xl font-bold mb-4">Today's Meal Plan</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <MealCard 
                        meal="Breakfast" 
                        title="Oatmeal with Berries" 
                        calories="300 kcal" 
                        image="https://picsum.photos/400/200?random=4"
                    />
                     <MealCard 
                        meal="Lunch" 
                        title="Grilled Chicken Salad" 
                        calories="450 kcal" 
                        image="https://picsum.photos/400/200?random=5"
                    />
                    <MealCard 
                        meal="Dinner" 
                        title="Salmon with Quinoa" 
                        calories="550 kcal" 
                        image="https://picsum.photos/400/200?random=6"
                    />
                </div>
            </div>
            <p className="text-center text-gray-400 mt-8">
              Ask your AI assistant: "Plan a 3-day muscle gain program."
            </p>
        </div>
    );
};

export default Plans;
