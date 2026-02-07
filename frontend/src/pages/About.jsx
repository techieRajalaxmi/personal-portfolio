import React from 'react';
import { Download, MapPin, Calendar, Mail, Phone } from 'lucide-react';
import { mockUser, mockSkills } from '../data/mock';

const About = () => {
  const coreSkills = mockSkills.filter(skill => skill.proficiencyLevel >= 85);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center">About Me</h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-8 sticky top-24 border border-gray-200">
                <div className="text-center mb-6">
                  <img
                    src={mockUser.profileImageUrl}
                    alt={mockUser.fullName}
                    className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-gray-100"
                  />
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{mockUser.fullName}</h2>
                  <p className="text-gray-600">Full-Stack Developer</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                    <span>{mockUser.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-5 w-5 mr-3 text-gray-400" />
                    <span>{mockUser.age} years old</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Mail className="h-5 w-5 mr-3 text-gray-400" />
                    <span className="text-sm">{mockUser.email}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Phone className="h-5 w-5 mr-3 text-gray-400" />
                    <span>{mockUser.contactNumber}</span>
                  </div>
                </div>

                <button className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center font-medium">
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-2 space-y-12">
              {/* About Section */}
              <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">My Background</h2>
                <div className="prose prose-lg max-w-none text-gray-600">
                  <p className="mb-4">
                    I'm a passionate Full-Stack Developer with over 5 years of experience building modern web applications.
                    My journey in software development started with a curiosity about how things work on the internet,
                    and it has evolved into a career dedicated to creating exceptional digital experiences.
                  </p>
                  <p className="mb-4">
                    Throughout my career, I've had the privilege of working with amazing teams at innovative companies,
                    building everything from small business websites to large-scale enterprise applications serving millions of users.
                    I specialize in creating scalable, maintainable, and performant solutions using modern technologies.
                  </p>
                  <p>
                    When I'm not coding, you can find me contributing to open-source projects, writing technical blogs,
                    or exploring new technologies. I believe in continuous learning and staying up-to-date with the latest
                    trends in software development.
                  </p>
                </div>
              </div>

              {/* What I Do */}
              <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">What I Do</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Frontend Development</h3>
                    <p className="text-gray-600">
                      Building responsive and interactive user interfaces using React, Angular, and modern CSS frameworks.
                      Focus on performance, accessibility, and user experience.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Backend Development</h3>
                    <p className="text-gray-600">
                      Designing and implementing robust APIs and microservices using Java Spring Boot, Node.js, and Python.
                      Expertise in RESTful and GraphQL architectures.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Database Design</h3>
                    <p className="text-gray-600">
                      Architecting efficient database schemas for both SQL (MySQL, PostgreSQL) and NoSQL (MongoDB, Redis)
                      databases. Optimization and performance tuning.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">DevOps & Cloud</h3>
                    <p className="text-gray-600">
                      Implementing CI/CD pipelines, containerization with Docker, orchestration with Kubernetes,
                      and cloud deployment on AWS and Azure.
                    </p>
                  </div>
                </div>
              </div>

              {/* Why Work With Me */}
              <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Work With Me</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold mt-1">
                      1
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Technical Expertise</h3>
                      <p className="text-gray-600">
                        Deep knowledge of modern tech stacks and architectural patterns. I stay current with industry trends
                        and continuously expand my skill set.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold mt-1">
                      2
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Problem Solver</h3>
                      <p className="text-gray-600">
                        I approach challenges methodically, breaking down complex problems into manageable solutions.
                        Focus on delivering value and meeting business objectives.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold mt-1">
                      3
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Collaborative Team Player</h3>
                      <p className="text-gray-600">
                        Experienced working in agile teams, conducting code reviews, and mentoring junior developers.
                        Strong communication skills and ability to work with cross-functional teams.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold mt-1">
                      4
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Quality & Security Focused</h3>
                      <p className="text-gray-600">
                        Committed to writing clean, maintainable code with comprehensive test coverage.
                        Security best practices integrated into every project.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Core Technologies */}
              <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Core Technologies</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {coreSkills.map((skill) => (
                    <div key={skill.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <img src={skill.iconUrl} alt={skill.name} className="h-10 w-10" />
                      <div>
                        <p className="font-semibold text-gray-900">{skill.name}</p>
                        <p className="text-sm text-gray-600">{skill.proficiencyLevel}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
