const SkillCard = ({ icon, title, technologies, }) => {
  // Color variants for different technologies

  return (
    <div className='bg-transparent text-white border border-slate-600 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 hover:bg-stone-800 transition-shadow w-80 text-center'>
      <div className={`text-4xl mb-4 text-slate-200`}>
        {icon}
      </div>
      <h3 className="font-semibold text-xl mb-2">{title}</h3>
      <p className="text-lg text-slate-400">{technologies}</p>
    </div>
  );
};

export default SkillCard;