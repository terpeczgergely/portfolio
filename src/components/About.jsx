import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-10 bg-neutral-800 text-slate-100 mt-10">
      <div className="container mx-auto px-24">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        <p className="text-xl text-slate-300 mb-6">
            Hello! I'm <span className='font-bold'>Gergely Terpecz</span>, a Cloud Engineer based in Hungary. I've started my cloud journey in 2023 with AWS and have been passionate 
            about it by learning and practicing.
        </p>
        <p className="text-xl text-slate-300">
          In 2025 I've familiarized myself with Kubernetes, and earned the title of <a href='https://www.cncf.io/training/kubestronaut/?_sft_lf-country=hu' className='text-sky-400 hover:underline'>Kubestronaut</a>, being the 12th in Hungary. This title is given to those people that have
          completed the Cloud Native Computing Foundation's (CNCF) Kubernetes associated exams. 
          I'm excited to continue my learning journey and contribute to innovative cloud projects.
        </p>
      </div>
    </section>
  )
}

export default About