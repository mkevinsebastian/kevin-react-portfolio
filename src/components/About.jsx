import React from 'react';

function About() {
  return (
    <section className="py-16 max-w-4xl mx-auto px-4">
      <div className="relative p-8 md:p-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
        {/* Decorative corner glows */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none"></div>

        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-purple inline-block">Hi!</h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed font-light">
            I am a versatile <span className="font-semibold text-white">Application Developer and Software Engineer</span> with a strong foundation in building secure, scalable enterprise solutions, currently advancing my postgraduate studies as a <span className="font-semibold text-white">Master of Information Technology</span> student at Bina Nusantara University (GPA 3.99/4.00).
          </p>

          <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-blue-500 inline-block">About Me</h2>
          <div className="space-y-6 text-lg text-gray-300 leading-relaxed font-light">
            <p>
              Currently, at <span className="font-semibold text-white">PT Infracom Technology</span>, I drive end-to-end development using <span className="font-medium text-blue-300">Mendix</span> and <span className="font-medium text-brand-cyan">OutSystems</span>, craft modern web platforms with <span className="font-medium text-brand-cyan">ReactJS and NextJS</span>, and architect back-end microservices and data pipelines utilizing <span className="font-medium text-brand-yellow">FastAPI, Node.js/Bun, and Golang</span>. Furthermore, I architect critical internal business systems, deploy AI-driven infrastructure utilizing <span className="font-medium text-green-400">LangChain, n8n, Ollama, and vLLM</span>, and manage containerized CI/CD pipelines (<span className="font-medium text-white">GitLab, Jenkins, Docker</span>).
            </p>
            <p>
              Previously, as a <span className="font-semibold text-white">Global Custom Application Support Intern at PT Freeport Indonesia</span>, I honed my analytical skills by debugging and resolving complex multi-layer application architectures utilizing <span className="font-medium text-purple-400">.NET Core</span>, <span className="font-medium text-red-400">Microsoft SQL Server</span>, and <span className="font-medium text-blue-500">Microsoft Azure</span>. Balancing practical industry experience with postgraduate research, I thrive on tackling technical challenges across the entire stack—from executing enterprise POCs and optimizing backend workflows to delivering intuitive front-end experiences.
            </p>
            <p>
              To stay at the forefront of the industry, I have earned <span className="font-semibold text-white">30+ professional certifications</span> across <span className="font-semibold text-white">Amazon Web Services (AWS)</span> (Generative AI Developer Professional, Developer Associate, Cloud & AI Practitioner), <span className="font-semibold text-white">Oracle Cloud Infrastructure (OCI)</span> (Migration Architect, Agentic AI, Generative AI, Architect, Developer & DevOps Professional), <span className="font-medium text-green-400">n8n</span>, <span className="font-medium text-blue-300">Mendix</span>, <span className="font-medium text-brand-cyan">OutSystems</span>, <span className="font-medium text-white">OpenText</span>, <span className="font-medium text-white">Rubrik</span>, and <span className="font-medium text-blue-500">IBM IT Scrum Master</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
