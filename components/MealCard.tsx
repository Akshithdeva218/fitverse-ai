
import React from 'react';

interface MealCardProps {
    meal: string;
    title: string;
    calories: string;
    image: string;
}

const MealCard: React.FC<MealCardProps> = ({ meal, title, calories, image }) => {
    return (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
            <img src={image} alt={title} className="w-full h-32 object-cover" />
            <div className="p-4">
                <p className="text-xs text-pink-400 font-semibold uppercase">{meal}</p>
                <h3 className="text-xl font-bold mt-1">{title}</h3>
                <p className="text-right mt-4 text-sm text-gray-300">{calories}</p>
            </div>
        </div>
    );
};

export default MealCard;
