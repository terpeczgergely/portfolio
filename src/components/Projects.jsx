import React from 'react'

const Projects = () => {
  return (
    <section id='projects' className='py-10 bg-neutral-800 text-slate-100 mt-10'>
     <div className="container mx-auto px-6">
  <h2 className="text-3xl font-bold text-center mb-12">Projects I have worked on</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-neutral-900 p-6 rounded-xl shadow-lg">
          <div className="bg-slate-500 h-48 rounded-lg mb-6 flex items-center justify-center">
            {/* Placeholder for architecture diagram */}
            <span className="text-slate-400">[Architecture Diagram]</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Multi-Region Kubernetes Cluster
                </h3>
                <p className="text-slate-600 mb-4">
                  Highly available Kubernetes deployment across multiple AWS
                  regions with automated failover.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded">
                    EKS
                  </span>
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded">
                    Terraform
                  </span>
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded">
                    AWS
                  </span>
                </div>
              </div>
            </div>

     </div>
    
      </section>
  )
}

export default Projects