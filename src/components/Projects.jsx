import React from 'react'

const Projects = () => {
  return (
    <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="bg-slate-100 h-48 rounded-lg mb-6 flex items-center justify-center">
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
  )
}

export default Projects