// Main call-to-action: scrolls smoothly to the section with the given id
const Button = ({ text, className = "", target }) => {
  const handleClick = (e) => {
    const section = document.getElementById(target);
    if (!section) return;

    e.preventDefault();
    const offset = window.innerHeight * 0.15; // leave some space at the top
    const top = section.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <a
      href={`#${target}`}
      onClick={handleClick}
      className={`${className} cta-wrapper`}
    >
      <div className="cta-button group">
        <div className="bg-circle" />
        <p className="text">{text}</p>
        <div className="arrow-wrapper">
          <img src="/images/arrow-down.svg" alt="" />
        </div>
      </div>
    </a>
  );
};

export default Button;
