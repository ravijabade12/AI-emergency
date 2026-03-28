import { motion } from 'motion/react';
import { AlertCircle, Phone, Share2, CheckCircle2, Droplets, MapPin, Hospital, Shield } from 'lucide-react';
import { EmergencyAnalysis } from '../services/geminiService';
import { useState } from 'react';

interface EmergencyResultProps {
  analysis: EmergencyAnalysis;
}

export default function EmergencyResult({ analysis }: EmergencyResultProps) {
  const [bloodGroup, setBloodGroup] = useState('');
  const [hospital, setHospital] = useState('');
  const [location, setLocation] = useState('');

  const severityColors = {
    Low: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    High: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    Critical: 'bg-red-500/10 text-red-400 border-red-500/20 animate-pulse',
  };

  const shareOnWhatsApp = () => {
    const text = `🚨 *EMERGENCY SUMMARY* 🚨\n\n*Situation:* ${analysis.situation}\n*Severity:* ${analysis.severity}\n\n*Summary:* ${analysis.summary}\n\n*Immediate Actions:* \n${analysis.actions.map(a => `• ${a}`).join('\n')}\n\n*Contact:* ${analysis.emergency_contact}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const shareBloodRequest = () => {
    const text = `🆘 *URGENT BLOOD REQUIRED* 🆘\n\n*Blood Group:* ${bloodGroup || 'Any'}\n*Hospital:* ${hospital || 'Nearest Hospital'}\n*Location:* ${location || 'Current Location'}\n\n*Situation:* ${analysis.summary}\n\nPlease share this message to help save a life. 🙏`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const getEmergencyButtons = () => {
    const sit = analysis.situation.toLowerCase();
    const buttons = [];

    // Primary AI suggested button
    buttons.push({
      label: `Call ${analysis.emergency_contact}`,
      number: analysis.emergency_contact.replace(/\D/g, ''),
      primary: true,
      icon: <Phone className="w-5 h-5" />
    });

    // Specific Fire button
    if (sit.includes('fire') || sit.includes('smoke') || sit.includes('explosion')) {
      if (!analysis.emergency_contact.includes('101')) {
        buttons.push({
          label: 'Call Fire Dept (101)',
          number: '101',
          primary: false,
          icon: <AlertCircle className="w-5 h-5" />
        });
      }
    }

    // Specific Police button
    if (sit.includes('crime') || sit.includes('theft') || sit.includes('assault') || sit.includes('police')) {
      if (!analysis.emergency_contact.includes('100')) {
        buttons.push({
          label: 'Call Police (100)',
          number: '100',
          primary: false,
          icon: <Shield className="w-5 h-5" />
        });
      }
    }

    return buttons;
  };

  const emergencyButtons = getEmergencyButtons();

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 pb-12">
      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-500/10 rounded-2xl">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-zinc-100">{analysis.situation}</h2>
              <p className="text-zinc-500 text-sm">Identified Emergency Type</p>
            </div>
          </div>
          <div className={`px-4 py-2 rounded-full border text-sm font-bold ${severityColors[analysis.severity]}`}>
            {analysis.severity} SEVERITY
          </div>
        </div>

        <div className="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700/50 mb-6">
          <p className="text-zinc-300 leading-relaxed italic">"{analysis.summary}"</p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {emergencyButtons.map((btn, idx) => (
              <button
                key={idx}
                onClick={() => window.open(`tel:${btn.number}`)}
                className={`flex items-center justify-center gap-3 p-4 rounded-2xl font-bold transition-all shadow-lg active:scale-95 ${
                  btn.primary 
                    ? 'bg-red-600 hover:bg-red-500 text-white' 
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700'
                }`}
              >
                {btn.icon}
                {btn.label}
              </button>
            ))}
          </div>
          <button
            onClick={shareOnWhatsApp}
            className="w-full flex items-center justify-center gap-3 p-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded-2xl font-bold transition-all border border-zinc-800 active:scale-95 text-sm"
          >
            <Share2 className="w-4 h-4" />
            Share Summary on WhatsApp
          </button>
        </div>
      </motion.div>

      {/* Actions Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl"
      >
        <h3 className="text-lg font-bold text-zinc-100 mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-green-500" />
          Immediate Actions
        </h3>
        <div className="space-y-3">
          {analysis.actions.map((action, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="flex gap-4 p-4 bg-zinc-800/30 rounded-2xl border border-zinc-800/50"
            >
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-zinc-800 rounded-full text-zinc-400 font-mono text-sm">
                {index + 1}
              </span>
              <p className="text-zinc-300">{action}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Blood Request Card (Conditional) */}
      {(analysis.blood_required || analysis.situation.toLowerCase().includes('bleed')) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-red-950/20 border border-red-900/30 rounded-3xl p-6 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-500/20 rounded-xl">
              <Droplets className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-red-400">Blood Request Helper</h3>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <Droplets className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Blood Group (e.g. O+)"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl text-zinc-100 focus:outline-none focus:border-red-500/50"
                />
              </div>
              <div className="relative">
                <Hospital className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Hospital Name"
                  value={hospital}
                  onChange={(e) => setHospital(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl text-zinc-100 focus:outline-none focus:border-red-500/50"
                />
              </div>
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Location / Address"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl text-zinc-100 focus:outline-none focus:border-red-500/50"
              />
            </div>
            <button
              onClick={shareBloodRequest}
              className="w-full flex items-center justify-center gap-3 p-4 bg-red-600 hover:bg-red-500 text-white rounded-2xl font-bold transition-all shadow-lg active:scale-95"
            >
              <Share2 className="w-5 h-5" />
              Share Blood Request on WhatsApp
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
