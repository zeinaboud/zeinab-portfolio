const TitleHeader = ({ title, sub }) => {
  return (
    <div className="flex flex-col items-center gap-4 md:gap-5">
      <div className="hero-badge">
        <p>{sub}</p>
      </div>
      <div>
        <h2 className="section-title text-center text-balance">
          {title}
        </h2>
      </div>
    </div>
  );
};

export default TitleHeader;
