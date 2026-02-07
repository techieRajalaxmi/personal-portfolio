import React, { useState } from 'react';
import { TrendingUp, Award } from 'lucide-react';
import { mockSkills, mockSkillTrends, mockCertifications, mockProjects } from '../data/mock';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Frontend', 'Backend', 'Database', 'DevOps', 'Cloud'];
  
  const filteredSkills = selectedCategory === 'All' 
    ? mockSkills 
    : mockSkills.filter(skill => skill.category === selectedCategory);

  // Calculate project skill usage
  const skillUsageData = mockSkills.slice(0, 6).map(skill => {
    const count = mockProjects.filter(project => 
      project.technologies.includes(skill.name)
    ).length;
    return { name: skill.name, count };
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">Skills Dashboard</h1>
          <p className="text-xl text-gray-600 text-center">My technical expertise and proficiency levels</p>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-gray-900 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="bg-white rounded-xl shadow-sm p-8 mb-12 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSkills.map((skill) => (
                <div key={skill.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img src={skill.iconUrl} alt={skill.name} className="h-8 w-8" />
                      <span className="font-semibold text-gray-900">{skill.name}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-600">{skill.proficiencyLevel}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gray-900 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${skill.proficiencyLevel}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">{skill.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Activity Trends */}
          <div className="bg-white rounded-xl shadow-sm p-8 mb-12 border border-gray-200">
            <div className="flex items-center mb-6">
              <TrendingUp className="h-6 w-6 text-gray-900 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">Skill Activity Trends</h2>
            </div>
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Month</th>
                      {mockSkillTrends[0] && Object.keys(mockSkillTrends[0]).filter(key => key !== 'month').map(skill => (
                        <th key={skill} className="text-center py-3 px-4 text-sm font-semibold text-gray-700">{skill}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {mockSkillTrends.map((trend, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm text-gray-900 font-medium">{trend.month}</td>
                        <td className="py-3 px-4 text-center text-sm text-gray-600">{trend.Java}%</td>
                        <td className="py-3 px-4 text-center text-sm text-gray-600">{trend.React}%</td>
                        <td className="py-3 px-4 text-center text-sm text-gray-600">{trend.Python}%</td>
                        <td className="py-3 px-4 text-center text-sm text-gray-600">{trend.Docker}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Skill Usage Across Projects */}
          <div className="bg-white rounded-xl shadow-sm p-8 mb-12 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Skill Usage Across Projects</h2>
            <div className="space-y-4">
              {skillUsageData.map((data, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{data.name}</span>
                    <span className="text-sm text-gray-600">{data.count} projects</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-gray-900 h-4 rounded-full transition-all duration-500"
                      style={{ width: `${(data.count / mockProjects.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Learning */}
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
            <div className="flex items-center mb-6">
              <Award className="h-6 w-6 text-gray-900 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">Certifications & Learning</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockCertifications.map((cert) => (
                <div key={cert.id} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <Award className="h-8 w-8 text-gray-700" />
                    <span className="text-xs text-gray-500">{new Date(cert.date).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{cert.issuer}</p>
                  <a
                    href={cert.credentialUrl}
                    className="text-sm text-gray-900 font-medium hover:underline"
                  >
                    View Credential →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;