'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: '电商平台',
      description: '基于 Next.js 和 TypeScript 构建的现代化电商平台，包含用户认证、商品管理、购物车、支付集成等功能。',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe', 'PostgreSQL'],
      image: '/api/placeholder/400/250',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/yourusername/project',
      featured: true,
    },
    {
      title: '任务管理应用',
      description: '一个功能完整的任务管理应用，支持拖拽排序、实时协作、文件上传等功能。',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'AWS S3'],
      image: '/api/placeholder/400/250',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/yourusername/project',
      featured: true,
    },
    {
      title: '个人博客系统',
      description: '使用 Next.js 和 MDX 构建的静态博客系统，支持 Markdown 写作、代码高亮、评论系统。',
      technologies: ['Next.js', 'MDX', 'Tailwind CSS', 'Vercel', 'Disqus'],
      image: '/api/placeholder/400/250',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/yourusername/project',
      featured: false,
    },
    {
      title: '天气应用',
      description: '实时天气查询应用，支持多城市天气对比、天气预报、空气质量指数等功能。',
      technologies: ['React', 'OpenWeather API', 'Chart.js', 'PWA'],
      image: '/api/placeholder/400/250',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/yourusername/project',
      featured: false,
    },
    {
      title: '音乐播放器',
      description: '现代化的音乐播放器应用，支持播放列表管理、音频可视化、歌词显示等功能。',
      technologies: ['React', 'Web Audio API', 'Canvas API', 'LocalStorage'],
      image: '/api/placeholder/400/250',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/yourusername/project',
      featured: false,
    },
    {
      title: '聊天应用',
      description: '实时聊天应用，支持群聊、私聊、文件传输、表情包等功能。',
      technologies: ['React', 'Socket.io', 'Express.js', 'MongoDB', 'Multer'],
      image: '/api/placeholder/400/250',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/yourusername/project',
      featured: false,
    },
  ]

  const featuredProjects = projects.filter(project => project.featured)
  const otherProjects = projects.filter(project => !project.featured)

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">项目展示</h2>
        </motion.div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            精选项目
          </h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group"
              >
                <div className="relative overflow-hidden rounded-lg mb-6">
                  <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-purple-100 flex items-center justify-center">
                    <span className="text-gray-500 text-lg">项目截图</span>
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                      >
                        <ExternalLink size={20} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                      >
                        <Github size={20} />
                      </a>
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h4>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    查看演示
                    <ArrowRight size={16} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    源代码
                    <Github size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            其他项目
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group"
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <div className="w-full h-32 bg-gradient-to-br from-primary-100 to-purple-100 flex items-center justify-center">
                    <span className="text-gray-500 text-sm">项目截图</span>
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-gray-900 p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
                      >
                        <ExternalLink size={16} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-gray-900 p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
                      >
                        <Github size={16} />
                      </a>
                    </div>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {project.title}
                </h4>
                <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
                <div className="flex space-x-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium inline-flex items-center gap-1"
                  >
                    演示
                    <ArrowRight size={14} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-700 text-sm font-medium inline-flex items-center gap-1"
                  >
                    代码
                    <Github size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
