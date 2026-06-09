import React from 'react';

const projects = [
  {
    id: 1,
    tagline: "Office of multiple interest content",
    title: "Collaborative & partnership",
    image: "../assets/project1.jpg" // Add your hover preview image here
  },
  {
    id: 2,
    tagline: "The hangar US Air force digital experimental",
    title: "We talk about our weight",
    image: "../assets/project2.jpg"
  },
  {
    id: 3,
    tagline: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
    image: "../assets/project3.jpg" // This row has the circular sticker/image in the design
  }
];

function ProjectListSection() {
  return (
    <section className="bg-white py-12 px-4 md:px-12">
      <div className="max-w-7xl mx-auto border-t border-slate-200">
        
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-8 border-b border-slate-200 cursor-pointer transition-colors duration-300 hover:bg-slate-50/50 px-2"
          >
            {/* Left Column: Subtle Subtext / Tagline */}
            <div className="md:col-span-3 text-slate-500 text-sm md:text-base font-medium max-w-xs leading-snug">
              {project.tagline}
            </div>

            {/* Middle Column: Large Bold Heading */}
            <div className="md:col-span-8 relative flex items-center">
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-slate-900 tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                {project.title}
              </h3>

              {/* Dynamic Image Badge Placement for Row 3 / Hover Visual */}
             
            </div>

            {/* Right Column: Arrow Indicator */}
            <div className="md:col-span-1 flex justify-end text-slate-400 group-hover:text-slate-900 transition-colors duration-300">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth={1.5} 
                stroke="currentColor" 
                className="w-6 h-6 transform transition-transform duration-300 group-hover:translate-x-1"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5l6 6m0 0l-6 6m6-6H3" />
              </svg>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default ProjectListSection;