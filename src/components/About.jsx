import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-20 bg-neutral-800 text-slate-100">
      <div className="container mx-auto px-24">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        <p className="text-xl text-slate-300 mb-6">
            Hello! I'm Gergely Terpecz, a Cloud Engineer based in Hungary. I've started my cloud journey in 2023 with AWS and have been passionate 
            about building scalable and efficient cloud solutions ever since. 
        </p>
        <p className="text-xl text-slate-300">
          This year I've familiarized myself with Kubernetes, and earned the title of <a href='https://www.cncf.io/training/kubestronaut/?_sft_lf-country=hu' className='text-sky-400 hover:underline'>Kubestronaut</a>. This title is given to those people that have
          completed the Cloud Native Computing Foundation's (CNCF) Kubernetes Fundamentals course and passed the associated exams. 
          I'm excited to continue my learning journey and contribute to innovative cloud projects.
        </p>
      </div>
    </section>
  )
}

export default About