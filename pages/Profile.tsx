
import React, { useState } from 'react';
import { useUser } from '../context/UserContext';

const Profile: React.FC = () => {
  const { user, updateUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [formState, setFormState] = useState({
    name: user.name || '',
    height: user.height || '',
    weight: user.weight || '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateUser({
      name: formState.name,
      height: Number(formState.height),
      weight: Number(formState.weight),
    });
    setIsEditing(false);
  };

  const InfoCard: React.FC<{ label: string; value: string | number | null; unit?: string }> = ({ label, value, unit }) => (
    <div className="bg-white/10 p-4 rounded-lg text-center">
      <p className="text-sm text-gray-300">{label}</p>
      <p className="text-2xl font-bold text-cyan-400">
        {value ?? 'N/A'} {value && unit}
      </p>
    </div>
  );

  return (
    <div className="container mx-auto max-w-2xl animate-fade-in">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-4xl font-bold">
            {user.name ? user.name.charAt(0).toUpperCase() : '?'}
          </div>
          <div>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={formState.name}
                onChange={handleInputChange}
                className="text-3xl font-bold bg-transparent border-b-2 border-cyan-400 focus:outline-none"
              />
            ) : (
              <h2 className="text-3xl font-bold">{user.name || 'User'}</h2>
            )}
            <p className="text-gray-400">Fitness Enthusiast</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {isEditing ? (
            <>
              <input type="number" name="height" placeholder="Height (cm)" value={formState.height} onChange={handleInputChange} className="bg-white/10 p-4 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-cyan-400" />
              <input type="number" name="weight" placeholder="Weight (kg)" value={formState.weight} onChange={handleInputChange} className="bg-white/10 p-4 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-cyan-400" />
            </>
          ) : (
            <>
              <InfoCard label="Height" value={user.height} unit="cm" />
              <InfoCard label="Weight" value={user.weight} unit="kg" />
            </>
          )}
          <InfoCard label="BMI" value={user.bmi} />
        </div>

        <div className="text-center">
          {isEditing ? (
            <button onClick={handleSave} className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Save Changes
            </button>
          ) : (
            <button onClick={() => setIsEditing(true)} className="bg-indigo-500 hover:bg-indigo-400 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
