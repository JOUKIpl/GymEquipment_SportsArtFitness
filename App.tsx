import React, { useState, useMemo } from 'react';
import { Machine } from './types';
import { MACHINES, MUSCLE_CATEGORIES } from './constants';
import MachineCard from './components/MachineCard';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Wszystkie');

  const filteredMachines = useMemo(() => {
    const machinesToEnd = ['P871', 'MS-101', 'A966', 'A967'];

    let machinesToDisplay;
    if (selectedCategory === 'Wszystkie') {
      machinesToDisplay = MACHINES;
    } else {
      machinesToDisplay = MACHINES.filter(machine =>
        machine.muscles.includes(selectedCategory) || machine.muscles.includes('Multi')
      );
    }

    // Exclude specific machines from 'Ławki' category
    if (selectedCategory === 'Ławki') {
      machinesToDisplay = machinesToDisplay.filter(machine => !machinesToEnd.includes(machine.code));
    }

    // Create a copy to sort, avoiding mutation of the original array
    const sortedMachines = [...machinesToDisplay];

    sortedMachines.sort((a, b) => {
      const aIsSpecial = machinesToEnd.includes(a.code);
      const bIsSpecial = machinesToEnd.includes(b.code);

      if (aIsSpecial && !bIsSpecial) {
        return 1; // a comes after b
      }
      if (!aIsSpecial && bIsSpecial) {
        return -1; // a comes before b
      }
      return 0; // maintain original relative order
    });

    return sortedMachines;
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-500 mb-2">
            Katalog Sprzętu SportsArtFitness
          </h1>
          <p className="text-lg text-gray-400">
            Wybierz grupę mięśniową, aby wyświetlić dedykowany sprzęt.
          </p>
        </header>

        <main>
          <nav className="mb-10 p-2 bg-gray-800/50 border border-gray-700 rounded-xl">
            <ul className="flex flex-wrap justify-center gap-2">
              {MUSCLE_CATEGORIES.map(category => {
                const isSpecialCategory = category === 'Ławki' || category === 'Multi';
                const isSelected = selectedCategory === category;

                const baseClasses = 'px-4 py-2 text-sm sm:text-base font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900';
                
                let colorClasses = '';
                if (isSpecialCategory) {
                    colorClasses = isSelected
                        ? 'bg-red-600 text-white shadow-lg focus:ring-red-500'
                        : 'bg-red-800 text-gray-300 hover:bg-red-700 focus:ring-red-500';
                } else {
                    colorClasses = isSelected
                        ? 'bg-green-600 text-white shadow-lg focus:ring-green-500'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600 focus:ring-green-500';
                }
                
                return (
                  <li key={category}>
                    <button
                      onClick={() => setSelectedCategory(category)}
                      className={`${baseClasses} ${colorClasses}`}
                      aria-pressed={isSelected}
                    >
                      {category}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <section aria-live="polite">
            <h2 className="text-2xl sm:text-3xl font-semibold border-b-2 border-green-500 pb-2 mb-6 text-white">
              Wyniki dla: <span className="text-green-400">{selectedCategory}</span>
            </h2>
            {filteredMachines.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                    {filteredMachines.map(machine => (
                        <MachineCard key={machine.code} machine={machine} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 px-4 bg-gray-800 rounded-lg">
                    <p className="text-gray-400">Nie znaleziono sprzętu w tej kategorii.</p>
                </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;
