import React from 'react';

function ProjectCard({ project }) {
  // Modern glassmorphic button styles
  const btnClass = "inline-flex items-center justify-center py-2 px-4 bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/30 text-white text-sm font-medium rounded-lg transition-all duration-300 backdrop-blur-md active:scale-95";

  return (
    <div className="group relative w-full h-full flex flex-col bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-yellow/10">
      
      {/* Image container with overlay */}
      <div className="relative overflow-hidden aspect-video bg-[#09090b]">
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent opacity-80 z-10"></div>
        <img 
          src={project.imgSrc} 
          alt={project.alt} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
      </div>

      <div className="relative z-20 flex flex-col flex-grow p-6 -mt-8">
        {/* Top Content */}
        <div className="flex-grow text-left">
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 mb-3 leading-snug">{project.title}</h3>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">{project.description}</p>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="space-y-1.5 mb-5 text-xs text-gray-300/90">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-brand-cyan mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {project.techStack && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.techStack.map((tech, idx) => (
                <span 
                  key={idx} 
                  className="text-[11px] font-medium bg-white/10 text-gray-200 px-2.5 py-1 rounded-full border border-white/15 group-hover:border-brand-cyan/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Content (Buttons / Confidential Badge) */}
        <div className="flex flex-wrap items-center gap-2 mt-auto pt-4 border-t border-white/10">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={btnClass}>
              <i className="fab fa-github mr-2"></i> GitHub
            </a>
          )}
          {project.linkUrl && (
            <a href={project.linkUrl} target="_blank" rel="noopener noreferrer" className={btnClass}>
              <i className="fas fa-external-link-alt mr-2"></i> {project.linkLabel || 'View Link'}
            </a>
          )}
          {project.paperUrl && (
            <a href={project.paperUrl} target="_blank" rel="noopener noreferrer" className={btnClass}>
              <i className="fas fa-file-alt mr-2"></i> Paper
            </a>
          )}
          {project.isConfidential && (
            <span className="inline-flex items-center gap-2 text-xs font-medium text-brand-yellow/90 bg-brand-yellow/10 border border-brand-yellow/25 px-3 py-1.5 rounded-lg">
              <i className="fas fa-shield-alt"></i> Enterprise Architecture (NDA / Confidential)
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;