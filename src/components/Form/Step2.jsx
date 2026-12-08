import { useState } from 'react';
import { motion } from 'framer-motion';

function Step2({ data, setData, onNext, onBack }) {
  const [skillInput, setSkillInput] = useState('');
  const [projectName, setProjectName] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [projectLink, setProjectLink] = useState('');
  const [expTitle, setExpTitle] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expYear, setExpYear] = useState('');

  const addSkill = () => {
    if (skillInput.trim() && !data.skills?.includes(skillInput.trim())) {
      setData({ ...data, skills: [...(data.skills || []), skillInput.trim()] });
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setData({ ...data, skills: data.skills.filter((s) => s !== skill) });
  };

  const addProject = () => {
    if (projectName.trim() && projectDesc.trim()) {
      setData({
        ...data,
        projects: [...(data.projects || []), { name: projectName, description: projectDesc, link: projectLink }],
      });
      setProjectName('');
      setProjectDesc('');
      setProjectLink('');
    }
  };

  const removeProject = (index) => {
    setData({ ...data, projects: data.projects.filter((_, i) => i !== index) });
  };

  const addExperience = () => {
    if (expTitle.trim() && expCompany.trim()) {
      setData({
        ...data,
        experience: [...(data.experience || []), { title: expTitle, company: expCompany, year: expYear }],
      });
      setExpTitle('');
      setExpCompany('');
      setExpYear('');
    }
  };

  const removeExperience = (index) => {
    setData({ ...data, experience: data.experience.filter((_, i) => i !== index) });
  };

  const isValid = data.skills?.length > 0 && data.projects?.length > 0;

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
              background: `radial-gradient(circle, ${['#8b5cf6', '#06b6d4', '#f472b6'][i % 3]}, transparent)`,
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
        <h2 className="text-2xl font-bold text-white">Your Skills & Work</h2>
        <p className="text-gray-400 text-sm mt-1">Add your skills, projects and experience</p>
      </div>

      {/* Skills */}
      <div>
        <label className="block text-gray-300 text-sm font-medium mb-1.5">
          Skills <span className="text-blue-400">*</span>
        </label>
        <div className="flex gap-2">
          <input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addSkill()}
            placeholder="e.g. React"
            className="flex-1 px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addSkill}
            className="px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-medium"
          >
            Add
          </motion.button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {data.skills?.map((skill) => (
            <motion.span
              key={skill}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-3.5 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm flex items-center gap-2 border border-blue-500/20"
            >
              {skill}
              <button onClick={() => removeSkill(skill)} className="text-blue-300 hover:text-white transition">×</button>
            </motion.span>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div>
        <label className="block text-gray-300 text-sm font-medium mb-1.5">
          Projects <span className="text-blue-400">*</span>
        </label>
        <div className="space-y-2">
          <input
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Project Name"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          <input
            value={projectDesc}
            onChange={(e) => setProjectDesc(e.target.value)}
            placeholder="Project Description"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          <input
            value={projectLink}
            onChange={(e) => setProjectLink(e.target.value)}
            placeholder="Project Link (optional)"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={addProject}
            className="w-full py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition font-medium"
          >
            + Add Project
          </motion.button>
        </div>
        <div className="space-y-2 mt-2">
          {data.projects?.map((project, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex justify-between items-center bg-[#0a1228] p-3 rounded-xl border border-gray-700"
            >
              <div>
                <p className="text-white text-sm font-medium">{project.name}</p>
                <p className="text-gray-400 text-xs">{project.description}</p>
              </div>
              <button onClick={() => removeProject(index)} className="text-red-400 hover:text-red-300 transition text-xl">×</button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <label className="block text-gray-300 text-sm font-medium mb-1.5">Experience</label>
        <div className="space-y-2">
          <input
            value={expTitle}
            onChange={(e) => setExpTitle(e.target.value)}
            placeholder="Job Title"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          <input
            value={expCompany}
            onChange={(e) => setExpCompany(e.target.value)}
            placeholder="Company"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          <input
            value={expYear}
            onChange={(e) => setExpYear(e.target.value)}
            placeholder="Year (e.g. 2024)"
            className="w-full px-4 py-3 bg-[#0a1228] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={addExperience}
            className="w-full py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition font-medium"
          >
            + Add Experience
          </motion.button>
        </div>
        <div className="space-y-2 mt-2">
          {data.experience?.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex justify-between items-center bg-[#0a1228] p-3 rounded-xl border border-gray-700"
            >
              <div>
                <p className="text-white text-sm font-medium">{exp.title}</p>
                <p className="text-gray-400 text-xs">{exp.company} {exp.year && `· ${exp.year}`}</p>
              </div>
              <button onClick={() => removeExperience(index)} className="text-red-400 hover:text-red-300 transition text-xl">×</button>
            </motion.div>
          ))}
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
          onClick={onNext}
          disabled={!isValid}
          className={`flex-1 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
            isValid
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'
              : 'bg-gray-700 text-gray-400 cursor-not-allowed'
          }`}
        >
          Next Step →
        </motion.button>
      </div>
    </motion.div>
  );
}

export default Step2;