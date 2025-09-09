import React from 'react'

import socialLinks from '../constants/socialsData';

const Contact = () => {
  return (
    <section id='contact' className='py-10 bg-transparent text-slate-100 mt-5'>
      <h1 className="text-4xl font-bold text-center mb-6">Contact Me!</h1>
      <div className='container mx-auto px-6 py-5 text-center text-3xl text-slate-50'>
        <div className="mb-4">You may find me on:</div>
        <ul className='flex justify-center gap-8 mb-4'>
          {socialLinks.map(link => (
            <li key={link.alt}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <img
                  src={link.img}
                  alt={link.alt}
                  className="w-12 h-12 hover:scale-110 transition-transform"
                />
              </a>
            </li>
          ))}
        </ul>
        <p className='text-slate-400 text-2xl'>Feel free to reach out!</p>
      </div>
    </section>
  )
}

export default Contact