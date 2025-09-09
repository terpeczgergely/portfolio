const SkillCard = ({ icon, title, technologies, }) => {
  // Color variants for different technologies

  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className={`text-4xl mb-4 text-slate-800`}>
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{technologies}</p>
    </div>
  );
};

export default SkillCard;