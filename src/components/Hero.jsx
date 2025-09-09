import React from "react";

const Hero = () => {
  return (
    <section className="min-h-[50vh] flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-slate-100 mb-6">
          Cloud Engineer <span className="text-2xl md:text-4xl">@ Devertix Cloud Kft.</span>
        </h2>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Building scalable cloud infrastructure with AWS, Kubernetes, and
          modern DevOps practices.
        </p>
      </div>
    </section>
  );
};

export default Hero;
