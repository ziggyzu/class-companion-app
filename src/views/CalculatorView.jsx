import React, { useState } from 'react';
import { Calculator, Target, Info } from 'lucide-react';

export default function CalculatorView() {
  const [currentMark, setCurrentMark] = useState('');
  const [courseworkWeight, setCourseworkWeight] = useState('60');
  const [targetGrade, setTargetGrade] = useState('80');
  
  const [result, setResult] = useState(null);

  const calculateRequiredScore = (e) => {
    e.preventDefault();
    
    // Formula: Target = (Current * CourseworkWeight) + (Required * FinalWeight)
    // We already know CurrentMark out of 100, CourseworkWeight out of 100, TargetGrade out of 100
    
    const curr = parseFloat(currentMark); // E.g., student scored 45 out of 60 so far? 
    // Wait, let's keep it simple: 
    // Student enters what they have OUT OF the coursework weight.
    // e.g., CW weight = 60. Current Score = 45 (out of 60).
    // Target = 80 (for A).
    // Final Exam Weight = 100 - 60 = 40.
    // Needed = Target - Current Score = 80 - 45 = 35. This 35 is out of 40 in final exam weight.
    // To get percentage on final: (35 / 40) * 100 = 87.5%
    
    const cwWeight = parseFloat(courseworkWeight);
    const finalWeight = 100 - cwWeight;
    const target = parseFloat(targetGrade);
    
    if (isNaN(curr) || isNaN(cwWeight) || isNaN(target)) return;

    const pointsNeeded = target - curr;
    
    if (pointsNeeded <= 0) {
      setResult({ possible: true, scoreOut100: 0, pointsNeeded: 0, finalWeight });
      return;
    }

    if (pointsNeeded > finalWeight) {
      setResult({ possible: false, pointsNeeded, finalWeight });
      return;
    }

    const percentageNeededOnFinal = (pointsNeeded / finalWeight) * 100;

    setResult({
      possible: true,
      scoreOut100: percentageNeededOnFinal.toFixed(1),
      pointsNeeded: pointsNeeded.toFixed(1),
      finalWeight
    });
  };

  return (
    <div className="space-y-6 pb-6 max-w-2xl mx-auto xl:mx-0">
      
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Grade Calculator</h1>
        <p className="text-gray-500 text-sm mt-1">Find out exactly what you need on your final exam.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
        <form onSubmit={calculateRequiredScore} className="space-y-5">
          
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1.5">Total Coursework Weight (%)</label>
            <div className="flex gap-2 mb-2">
               {['40', '50', '60', '70'].map(w => (
                 <button 
                  key={w} 
                  type="button"
                  onClick={() => setCourseworkWeight(w)}
                  className={`flex-1 py-2 text-sm font-medium rounded-xl border transition-colors ${courseworkWeight === w ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                   {w}%
                 </button>
               ))}
            </div>
            <p className="text-xs text-gray-500 flex items-center gap-1"><Info size={12}/> Final exam weight will be {100 - parseInt(courseworkWeight)}%</p>
          </div>

          <div>
             <label className="block text-sm font-semibold text-gray-900 mb-1.5">
               Your Current Score (out of {courseworkWeight}%)
             </label>
             <input 
               type="number" 
               step="0.1"
               required
               value={currentMark}
               onChange={(e) => setCurrentMark(e.target.value)}
               placeholder={`E.g., 42.5`}
               className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
             />
          </div>

          <div>
             <label className="block text-sm font-semibold text-gray-900 mb-1.5">
               Target Final Grade (%)
             </label>
             <input 
               type="number" 
               required
               value={targetGrade}
               onChange={(e) => setTargetGrade(e.target.value)}
               placeholder="E.g., 80 for 'A'"
               className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
             />
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm text-sm"
          >
            Calculate Required Score
          </button>
        </form>
      </div>

      {/* Result Display */}
      {result && (
        <div className={`p-6 rounded-3xl border shadow-sm transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 ${result.possible ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${result.possible ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
              <Target size={24} />
            </div>
            <div>
              {result.possible ? (
                <>
                  <h3 className="text-xl font-black text-emerald-800 tracking-tight leading-tight">You need {result.scoreOut100}% on the final exam.</h3>
                  <p className="text-emerald-700 text-sm mt-2">
                    You need to score <strong>{result.pointsNeeded}</strong> out of the remaining {result.finalWeight} points to reach your target of {targetGrade}%.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-black text-red-800 tracking-tight leading-tight">Target mathematically impossible.</h3>
                  <p className="text-red-700 text-sm mt-2">
                    Even if you score 100% on the final exam ({result.finalWeight} points), you'd only reach {(parseFloat(currentMark) + result.finalWeight).toFixed(1)}%. Lower your target grade.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
