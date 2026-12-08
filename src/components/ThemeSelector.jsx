import { motion } from 'framer-motion';
import { useState } from 'react';

function ThemeSelector({ theme, setTheme, onGenerate }) {
  const [selected, setSelected] = useState(theme || 'purple-aura');

  const themes = [
    {
      id: 'sandstone',
      name: 'Sandstone',
      type: 'Warm',
      description: 'Editorial and natural',
      preview: 'bg-gradient-to-br from-[#f5efe7] to-[#e7d6c1]',
      accent: '#b37d5a',
      bg: '#f5efe7',
      surface: '#fffaf4',
      text: '#1d1b1a',
      muted: '#6a5d52',
      tag: 'Warm'
    },
    {
      id: 'forest-ink',
      name: 'Forest Ink',
      type: 'Dark',
      description: 'Deep and grounded',
      preview: 'bg-gradient-to-br from-[#1a231d] to-[#2d3a34]',
      accent: '#7e9a89',
      bg: '#1a231d',
      surface: '#24312c',
      text: '#f4f0ea',
      muted: '#b1b8b2',
      tag: 'Classic'
    },
    {
      id: 'linen-studio',
      name: 'Linen Studio',
      type: 'Light',
      description: 'Minimal and polished',
      preview: 'bg-gradient-to-br from-[#f7f4f1] to-[#efebe5]',
      accent: '#8a7768',
      bg: '#f7f4f1',
      surface: '#ffffff',
      text: '#1d1a17',
      muted: '#6f685f',
      tag: 'Clean'
    },
    {
      id: 'clay-glow',
      name: 'Clay Glow',
      type: 'Warm',
      description: 'Soft and welcoming',
      preview: 'bg-gradient-to-br from-[#f6eae0] to-[#ead7c9]',
      accent: '#b76c4f',
      bg: '#f6eae0',
      surface: '#fffaf7',
      text: '#221d1a',
      muted: '#6c5852',
      tag: 'Soft'
    },
    {
      id: 'charcoal-ivory',
      name: 'Charcoal Ivory',
      type: 'Dark',
      description: 'Refined and timeless',
      preview: 'bg-gradient-to-br from-[#171716] to-[#2a2b2a]',
      accent: '#c9b29b',
      bg: '#171716',
      surface: '#242423',
      text: '#f3efe9',
      muted: '#c5c0ba',
      tag: 'Rich'
    },
    {
      id: 'sage-blush',
      name: 'Sage Blush',
      type: 'Light',
      description: 'Fresh with depth',
      preview: 'bg-gradient-to-br from-[#eef4ef] to-[#f4eee9]',
      accent: '#8aa190',
      bg: '#eef4ef',
      surface: '#ffffff',
      text: '#1f2420',
      muted: '#68746d',
      tag: 'Natural'
    }
  ];

  const handleSelect = (id) => {
    setSelected(id);
    setTheme(id);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#f4efe8] flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(179,125,90,0.12),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(95,123,109,0.12),_transparent_30%)]" />
      </div>

      <div className="absolute inset-0 z-0 opacity-40">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(30, 24, 20, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30, 24, 20, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '54px 54px'
        }} />
      </div>

      <div className="relative z-10 max-w-6xl w-full">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-5 py-1.5 rounded-full border border-[#d6c4b3] bg-[#fbf7f3] mb-4 shadow-sm">
            <span className="text-[10px] font-medium text-[#6f584c] tracking-[0.2em] uppercase">
              Curated palettes
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-[#1d1a17]">
            Choose your <span className="font-semibold text-[#8c6a55]">Aesthetic</span>
          </h2>
          <p className="text-sm text-[#5c5752] mt-3 max-w-md mx-auto font-light tracking-wide">
            A softer, more natural look that feels premium and human.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {themes.map((t, index) => {
            const isSelected = selected === t.id;

            return (
              <motion.div
                key={t.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                onClick={() => handleSelect(t.id)}
                className={`cursor-pointer rounded-[26px] p-[1px] transition-all duration-500 ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#b88b6f] via-[#d4b9a7] to-[#7f9788] shadow-[0_18px_40px_rgba(126,98,78,0.18)] scale-[1.01]'
                    : 'hover:scale-[1.01] hover:shadow-[0_10px_24px_rgba(64,52,45,0.08)]'
                }`}
              >
                <div className={`rounded-[25px] overflow-hidden ${t.preview} p-6 h-56 flex flex-col justify-between relative transition-all duration-500`}>
                  
                  {/* Tag */}
                  {t.tag && (
                    <div className="absolute top-4 right-4">
                      <span className={`text-[8px] font-medium tracking-[0.15em] uppercase px-3 py-1 rounded-full ${
                        t.type === 'Dark' 
                          ? 'bg-white/10 text-white/60 border border-white/5'
                          : 'bg-black/5 text-black/40 border border-black/5'
                      }`}>
                        {t.tag}
                      </span>
                    </div>
                  )}

                  {/* Type Badge */}
                  <div className="flex justify-end">
                    <span className={`text-[9px] font-medium tracking-[0.15em] uppercase px-3 py-1 rounded-full ${
                      t.type === 'Dark' 
                        ? 'bg-white/5 text-white/30' 
                        : 'bg-black/5 text-black/20'
                    }`}>
                      {t.type}
                    </span>
                  </div>

                  {/* Preview Elements */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full transition-all duration-300 ${
                        isSelected ? 'ring-2 ring-white/30 shadow-lg' : ''
                      }`} style={{ background: t.accent }} />
                      <div className={`w-12 h-0.5 rounded-full transition-all duration-300`} style={{ background: t.accent, opacity: 0.4 }} />
                    </div>
                    <div className="space-y-1.5">
                      <div className={`w-16 h-0.5 rounded-full transition-all duration-300`} style={{ background: t.accent, opacity: 0.25 }} />
                      <div className={`w-10 h-0.5 rounded-full transition-all duration-300`} style={{ background: t.accent, opacity: 0.12 }} />
                      <div className={`w-13 h-0.5 rounded-full transition-all duration-300`} style={{ background: t.accent, opacity: 0.08 }} />
                    </div>
                  </div>

                  {/* Theme Info */}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className={`font-semibold text-base tracking-tight ${
                        t.type === 'Dark' ? 'text-white' : 'text-gray-800'
                      }`}>
                        {t.name}
                      </h3>
                      {isSelected && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-4 h-4 rounded-full bg-green-500 text-white text-[8px] flex items-center justify-center shadow-lg shadow-green-500/30"
                        >
                          ✓
                        </motion.span>
                      )}
                    </div>
                    <p className={`text-[10px] font-light tracking-wide ${
                      t.type === 'Dark' ? 'text-white/35' : 'text-gray-400'
                    }`}>
                      {t.description}
                    </p>
                  </div>

                  {/* Selected Glow */}
                  {isSelected && (
                    <motion.div
                      layoutId="selectedGlow"
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${t.accent}15, transparent 70%)`
                      }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          {/* Selected Theme Preview */}
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-6 py-2.5 rounded-full border border-[#d9c7b5] bg-[#fffdfa] mb-6 shadow-sm"
            >
              <span className="text-xs text-[#655d57] font-light tracking-wide">
                Selected: <span className="font-medium text-[#2a2724]">
                  {themes.find(t => t.id === selected)?.name}
                </span>
                <span className="text-[#9d8b7b] mx-2">·</span>
                <span className="text-[#736960]">
                  {themes.find(t => t.id === selected)?.type}
                </span>
              </span>
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onGenerate}
            className="group relative px-12 py-4 bg-[#2b2a28] text-[#f9f6f1] rounded-full text-sm font-medium tracking-wide shadow-[0_18px_35px_rgba(36,33,29,0.18)] transition-all duration-300 flex items-center gap-3 mx-auto overflow-hidden"
          >
            <span className="relative z-10">Generate My Portfolio</span>
            <motion.span 
              className="relative z-10 text-lg"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>

          <p className="text-[9px] text-[#837a73] mt-5 tracking-[0.2em] uppercase font-light">
            Tailored for a refined portfolio identity
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default ThemeSelector;