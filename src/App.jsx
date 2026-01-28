import { useState, useEffect } from 'react'

export default function App() {
  // 1. Local Storage se data uthana ya naya banana
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('form_data');
    return saved ? JSON.parse(saved) : { name: '', email: '', username: '', password: '' };
  });

  const [step, setStep] = useState(1);

  // 2. Autosave: Jab bhi formData badle, storage mein save kar do
  useEffect(() => {
    localStorage.setItem('form_data', JSON.stringify(formData));
  }, [formData]);

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
        
        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-black uppercase tracking-widest text-blue-600 font-sans">Step {step} of 3</span>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{(step/3*100).toFixed(0)}% Done</span>
          </div>
          <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden border border-gray-50">
            <div 
              className="bg-blue-600 h-full transition-all duration-700 ease-out" 
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Form Content Area */}
        <div className="min-h-[250px]">
          {step === 1 && (
            <div className="animate-in fade-in duration-500">
              <h2 className="text-3xl font-black text-gray-900 mb-2">Basic Info 👤</h2>
              <p className="text-gray-500 mb-8 font-medium">Let's get to know you first.</p>
              <input 
                type="text" placeholder="Full Name" 
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl mb-4 focus:bg-white focus:border-blue-500 outline-none transition-all"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="email" placeholder="Email Address" 
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in duration-500">
              <h2 className="text-3xl font-black text-gray-900 mb-2">Security 🔐</h2>
              <p className="text-gray-500 mb-8 font-medium">Keep your account safe.</p>
              <input 
                type="text" placeholder="Username" 
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl mb-4 focus:bg-white focus:border-blue-500 outline-none transition-all"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
              <input 
                type="password" placeholder="Password" 
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          )}

          {step === 3 && (
            <div className="animate-in zoom-in duration-500 text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">✓</div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Review ✅</h2>
              <p className="text-gray-500 mb-6 font-medium">Is everything correct?</p>
              <div className="bg-gray-50 p-6 rounded-3xl text-left space-y-3 border border-gray-100 shadow-sm">
                <p className="text-sm font-bold text-gray-400 uppercase">Name: <span className="text-gray-800 ml-2">{formData.name || '---'}</span></p>
                <p className="text-sm font-bold text-gray-400 uppercase">Email: <span className="text-gray-800 ml-2">{formData.email || '---'}</span></p>
              </div>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-12 flex items-center justify-between gap-4">
          <button 
            disabled={step === 1}
            onClick={prevStep}
            className={`flex-1 py-4 rounded-2xl font-bold transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
          >
            Back
          </button>
          
          <button 
            onClick={() => step < 3 ? nextStep() : alert("Registration Complete! 🎉")}
            className="flex-[2] bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-200"
          >
            {step === 3 ? 'Confirm & Finish' : 'Continue'}
          </button>
        </div>

      </div>
    </div>
  )
}