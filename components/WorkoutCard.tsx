
import React from 'react';

interface WorkoutCardProps {
    title: string;
    duration: string;
    calories: string;
    category: string;
    image: string;
}

const WorkoutCard: React.FC<WorkoutCardProps> = ({ title, duration, calories, category, image }) => {
    return (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
            <img src={image} alt={title} className="w-full h-32 object-cover" />
            <div className="p-4">
                <p className="text-xs text-cyan-400 font-semibold uppercase">{category}</p>
                <h3 className="text-xl font-bold mt-1">{title}</h3>
                <div className="flex justify-between items-center mt-4 text-sm text-gray-300">
                    <span>{duration}</span>
                    <span>{calories}</span>
                </div>
            </div>
        </div>
    );
};

export default WorkoutCard;
