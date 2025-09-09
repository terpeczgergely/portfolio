import React from 'react'

const CertsCards = ({ cert_name = 'placeholder', link = 'https://www.credly.com/', img_url}) => {
  return (
    <div className='bg-transparent text-white border border-slate-600 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 hover:bg-stone-800 transition-shadow w-80 text-center'>
      <h2>{cert_name}</h2>
    <a href={link} target="_blank" rel="noopener noreferrer">
      <p className='font-bold'>View Certificate on Credly</p>
    </a>
    {img_url && (
      <img src={img_url} alt={cert_name} className='mx-auto mt-4 w-48 h-auto' />
      )}
    </div>
  )
}

export default CertsCards