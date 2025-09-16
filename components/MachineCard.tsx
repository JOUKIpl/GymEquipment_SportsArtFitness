import React, { useState } from 'react';
import { Machine } from '../types';

interface MachineCardProps {
  machine: Machine;
}

const MachineCard: React.FC<MachineCardProps> = ({ machine }) => {
  const [imageError, setImageError] = useState(false);

  const getInitials = (name: string): string => {
    const cleanedName = name.replace(/\//g, ' ');
    const parts = cleanedName.split(' ').filter(Boolean);
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    if (parts.length === 1 && parts[0].length > 1) {
      return parts[0].substring(0, 2).toUpperCase();
    }
    if (parts.length === 1) {
      return parts[0].toUpperCase();
    }
    return 'SA'; // Default initials
  };

  const commonClassName = "bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-all duration-300 group block";
  const hoverClassName = "transform hover:scale-105 hover:shadow-green-500/20";

  const CardContent = () => (
    <>
      <div className="aspect-square bg-gray-700 flex items-center justify-center overflow-hidden">
        {machine.imageUrl && !imageError ? (
          <img 
            src={machine.imageUrl} 
            alt={machine.name} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-600">
            <span className="text-4xl font-bold text-gray-400 select-none">
              {getInitials(machine.name)}
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-md font-bold text-green-400 truncate">{machine.code}</h3>
        <p className="text-sm text-gray-300 group-hover:text-white truncate">{machine.name}</p>
      </div>
    </>
  );

  if (machine.link) {
    return (
      <a 
        href={machine.link} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={`${commonClassName} ${hoverClassName}`}
        aria-label={`Zobacz więcej o ${machine.name}`}
      >
        <CardContent />
      </a>
    );
  }

  return (
    <div className={commonClassName} aria-label={machine.name}>
      <CardContent />
    </div>
  );
};

export default MachineCard;
