import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <a
              key={index}
              href={socialImg.link}
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
              aria-label={socialImg.name}
            >
              <img
                src={socialImg.imgPath}
                alt=""
                className={socialImg.invert ? "size-7 invert" : ""}
              />
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center">
            © {new Date().getFullYear()} Zeinab Oudaimah. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
