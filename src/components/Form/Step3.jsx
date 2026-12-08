import { motion } from 'framer-motion';
import { useRef } from 'react';

function Step3({ data, setData, onBack, onGenerate }) {
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setData({ ...data, socialLinks: { ...data.socialLinks, [e.target.name]: e.target.value } });
  };

  const handlePhoneChange = (e) => {
    setData({ ...data, phone: e.target.value });
  };

  const handleEduChange = (e) => {
    setData({ ...data, education: { ...data.education, [e.target.name]: e.target.value } });
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, resume: reader.result, resumeName: file.name });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeResume = () => {
    setData({ ...data, resume: '', resumeName: '' });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isValid = data.phone?.trim() || data.socialLinks?.github || data.socialLinks?.linkedin;

  return (
    <motion.div
      initial={{ x: 30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -30, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-5 relative"
    >
      {/* ===== INNER BACKGROUND PARTICLES ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl -z-10">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`inner-${i}`}
            className="absolute rounded-full"
            style={{
              width: 2 + Math.random() * 3,
              height: 2 + Math.random() * 3,
              background: `radial-gradient(circle, ${['#34d399', '#f59e0b', '#ec4899'][i % 3]}, transparent)`,
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: 0.05 + Math.random() * 0.08
            }}
            animate={{
              y: [0, -15 - Math.random() * 20, 0],
              x: [0, (Math.random() - 0.5) * 15, 0],
              opacity: [0.03, 0.12, 0.03]
            }}
            transition={{
              duration: 15 + Math.random() * 15,
              repeat: Infinity,
              delay: Math.random() * 15,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white">Connect & Share</h2>
        <p className="text-gray-400 text-sm mt-1">Add your social profiles, phone & resume</p>
      </div>

      <div className="space-y-4">
        {/* Phone Number */}
        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">
            Phone Number <span className="text-blue-400">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <i className="fas fa-phone" />
            </span>
            <input
              name="phone"
              value={data.phone || ''}
              onChange={handlePhoneChange}
              placeholder="e.g. 92 000 0000000"
              className="w-full pl-10 pr-4 py-3.5 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Include country code (e.g., 92 for Pakistan)</p>
        </div>

        {/* Resume Upload */}
        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">
            Upload Resume
          </label>
          
          <div className="flex items-center gap-4">
            {data.resume ? (
              <div className="flex-1 flex items-center gap-3 p-3 bg-[#0a1228] border border-green-500/30 rounded-xl">
                <i className="fas fa-file-pdf text-green-400 text-xl" />
                <span className="text-sm text-gray-300 truncate flex-1">{data.resumeName || 'Resume.pdf'}</span>
                <button
                  onClick={removeResume}
                  className="text-red-400 hover:text-red-300 transition text-sm"
                >
                  Remove
                </button>
              </div>
            ) : (
              <>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="hidden"
                  id="resumeInput"
                />
                <label
                  htmlFor="resumeInput"
                  className="cursor-pointer flex-1 flex items-center gap-3 px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-gray-300 text-sm hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                >
                  <i className="fas fa-upload text-xs" />
                  <span>Upload Resume (PDF, DOC)</span>
                </label>
              </>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">Upload your resume in PDF or DOC format</p>
        </div>

        {/* GitHub */}
        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">GitHub URL</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <i className="fab fa-github" />
            </span>
            <input
              name="github"
              value={data.socialLinks?.github || ''}
              onChange={handleChange}
              placeholder="https://github.com/yourusername"
              className="w-full pl-10 pr-4 py-3.5 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>

        {/* LinkedIn */}
        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">LinkedIn URL</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <i className="fab fa-linkedin" />
            </span>
            <input
              name="linkedin"
              value={data.socialLinks?.linkedin || ''}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/yourusername"
              className="w-full pl-10 pr-4 py-3.5 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>

        {/* Twitter */}
        <div className="group">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">Twitter URL</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <i className="fab fa-twitter" />
            </span>
            <input
              name="twitter"
              value={data.socialLinks?.twitter || ''}
              onChange={handleChange}
              placeholder="https://twitter.com/yourusername"
              className="w-full pl-10 pr-4 py-3.5 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>

        {/* Education */}
        <div className="border-t border-gray-800 pt-4">
          <label className="block text-gray-300 text-sm font-medium mb-1.5">Education</label>
          <input
            name="degree"
            value={data.education?.degree || ''}
            onChange={handleEduChange}
            placeholder="e.g. BS Computer Science"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all mb-2"
          />
          <input
            name="institution"
            value={data.education?.institution || ''}
            onChange={handleEduChange}
            placeholder="University Name"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all mb-2"
          />
          <input
            name="year"
            value={data.education?.year || ''}
            onChange={handleEduChange}
            placeholder="Year (e.g. 2024)"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="flex-1 py-3.5 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition font-medium"
        >
          ← Back
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onGenerate}
          disabled={!isValid}
          className={`flex-1 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
            isValid
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40'
              : 'bg-gray-700 text-gray-400 cursor-not-allowed'
          }`}
        >
          ✨ Generate Portfolio
        </motion.button>
      </div>
    </motion.div>
  );
}

export default Step3;