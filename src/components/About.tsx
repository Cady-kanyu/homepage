'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, GraduationCap, Briefcase } from 'lucide-react'

const About = () => {
  const experiences = [
    {
      title: '高级前端开发者',
      company: '科技公司',
      period: '2022 - 至今',
      description: '负责公司核心产品的前端开发，使用 React、TypeScript 等技术栈。',
      icon: Briefcase,
    },
    {
      title: '前端开发者',
      company: '创业公司',
      period: '2020 - 2022',
      description: '参与多个项目的开发，积累了丰富的实战经验。',
      icon: Briefcase,
    },
  ]

  const education = [
    {
      degree: '计算机科学学士',
      school: '知名大学',
      period: '2016 - 2020',
      description: '主修计算机科学，辅修设计学。',
      icon: GraduationCap,
    },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">关于我</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Personal Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">个人简介</h3>
            <div className="space-y-4 text-gray-600">
              <p>
                我是一名充满热情的全栈开发者，拥有 4+ 年的开发经验。
                我专注于创建用户友好、性能优异的 Web 应用程序。
              </p>
              <p>
                我的技术栈包括 React、Next.js、TypeScript、Node.js 等现代 Web 技术。
                我热爱学习新技术，并且积极参与开源项目。
              </p>
              <p>
                在工作之外，我喜欢阅读技术博客、参加技术会议，
                并且喜欢在 GitHub 上分享我的项目和知识。
              </p>
            </div>

            {/* Personal Details */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center text-gray-600">
                <Calendar size={20} className="mr-3 text-primary-600" />
                <span>1998年出生</span>
              </div>
              <div className="flex items-center text-gray-600">
                <MapPin size={20} className="mr-3 text-primary-600" />
                <span>北京，中国</span>
              </div>
              <div className="flex items-center text-gray-600">
                <GraduationCap size={20} className="mr-3 text-primary-600" />
                <span>计算机科学学士学位</span>
              </div>
            </div>
          </motion.div>

          {/* Experience & Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">工作经历</h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div key={index} className="card">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <exp.icon size={24} className="text-primary-600" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {exp.title}
                      </h4>
                      <p className="text-primary-600 font-medium">{exp.company}</p>
                      <p className="text-sm text-gray-500 mb-2">{exp.period}</p>
                      <p className="text-gray-600">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-6 mt-12">教育背景</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="card">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <edu.icon size={24} className="text-primary-600" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {edu.degree}
                      </h4>
                      <p className="text-primary-600 font-medium">{edu.school}</p>
                      <p className="text-sm text-gray-500 mb-2">{edu.period}</p>
                      <p className="text-gray-600">{edu.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
