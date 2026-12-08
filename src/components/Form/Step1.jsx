import { motion } from 'framer-motion';
import { useState, useRef } from 'react';

function Step1({ data, setData, onNext }) {
  const [preview, setPreview] = useState(data.profileImage || '');
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setPreview(base64String);
        setData({ ...data, profileImage: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setPreview('');
    setData({ ...data, profileImage: '' });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isValid = data.name?.trim() && data.title?.trim() && data.about?.trim();

  return (
    <motion.div
      initial={{ x: 30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -30, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-5 relative"
    >
      {/* ===== PROMINENT PARTICLES BACKGROUND - HIGHLY VISIBLE ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl -z-10">
        {[...Array(45)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 4 + Math.random() * 8,
              height: 4 + Math.random() * 8,
              background: `radial-gradient(circle, ${['#3b82f6', '#8b5cf6', '#06b6d4', '#f472b6', '#34d399', '#f59e0b', '#ec4899', '#6366f1'][i % 8]}, transparent)`,
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              boxShadow: `0 0 ${20 + Math.random() * 30}px ${['#3b82f6', '#8b5cf6', '#06b6d4', '#f472b6', '#34d399', '#f59e0b', '#ec4899', '#6366f1'][i % 8]}66`,
              opacity: 0.4 + Math.random() * 0.5,
            }}
            animate={{
              y: [0, -25 - Math.random() * 40, 0],
              x: [0, (Math.random() - 0.5) * 25, 0],
              scale: [0.6, 2, 0.6],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 8 + Math.random() * 12,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white">Tell Us About Yourself</h2>
        <p className="text-gray-400 text-sm mt-1">Let's start with the basics</p>
      </div>

      <div className="space-y-4 relative z-10">
        {/* Profile Image Upload */}
        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">
            Profile Image
          </label>
          
          <div className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              {preview ? (
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-blue-500/30 group-hover:border-blue-500 transition-all duration-300">
                  <img 
                    src={preview} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={removeImage}
                    className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center hover:bg-red-600 transition-all duration-300 shadow-lg"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center text-gray-500 text-2xl bg-[#0a1228] group-hover:border-blue-500 transition-all duration-300">
                  <i className="fas fa-user" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="profileImageInput"
              />
              <label
                htmlFor="profileImageInput"
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 bg-[#0a1228] border border-gray-700 rounded-xl text-gray-300 text-sm hover:border-blue-500 hover:text-blue-400 transition-all duration-300 group"
              >
                <i className="fas fa-upload text-xs" />
                <span>{preview ? 'Change Photo' : 'Upload Photo'}</span>
              </label>
              {preview && (
                <p className="text-xs text-gray-500 mt-1">Click × to remove</p>
              )}
              {!preview && (
                <p className="text-xs text-gray-500 mt-1">JPG, PNG, GIF (max 5MB)</p>
              )}
            </div>
          </div>
        </div>

        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">
            Full Name <span className="text-blue-400">*</span>
          </label>
          <input
            name="name"
            value={data.name || ''}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            className="w-full px-4 py-3.5 bg-[#0a1228]/80 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 group-hover:border-gray-600 backdrop-blur-sm"
          />
        </div>

        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">
            Professional Title <span className="text-blue-400">*</span>
          </label>
          <input
            name="title"
            value={data.title || ''}
            onChange={handleChange}
            placeholder="e.g. Full Stack Developer"
            className="w-full px-4 py-3.5 bg-[#0a1228]/80 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 group-hover:border-gray-600 backdrop-blur-sm"
          />
        </div>

        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">
            About You <span className="text-blue-400">*</span>
          </label>
          <textarea
            name="about"
            value={data.about || ''}
            onChange={handleChange}
            rows="3"
            placeholder="Tell us about yourself..."
            className="w-full px-4 py-3.5 bg-[#0a1228]/80 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 group-hover:border-gray-600 resize-none backdrop-blur-sm"
          />
          <p className="text-xs text-gray-500 mt-1.5 text-right">
            {data.about?.length || 0} characters
          </p>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        disabled={!isValid}
        className={`w-full py-3.5 rounded-xl font-semibold transition-all duration-300 relative z-10 ${
          isValid
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02]'
            : 'bg-gray-700 text-gray-400 cursor-not-allowed'
        }`}
      >
        Next Step →
      </motion.button>
    </motion.div>
  );
}

export default Step1;