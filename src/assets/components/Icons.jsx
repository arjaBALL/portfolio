/** @format */

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faEnvelope,
  faDownload,
  faArrowRight,
  faBars,
  faPhone,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import {
  faGithub,
  faLinkedin,
  faReact,
  faHtml5,
  faCss3Alt,
  faJs,
  faPhp,
  faLaravel,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

const icons = {
  mail: faEnvelope,
  download: faDownload,
  arrowRight: faArrowRight,
  menu: faBars,
  close: faXmark,
  phone: faPhone,

  github: faGithub,
  linkedin: faLinkedin,
  facebook: faFacebook,

  react: faReact,
  html: faHtml5,
  css: faCss3Alt,
  javascript: faJs,
  php: faPhp,
  laravel: faLaravel,
};

const Icon = ({ name, className = "" }) => {
  const icon = icons[name];

  if (!icon) {
    return null;
  }

  return <FontAwesomeIcon icon={icon} className={className} />;
};

export default Icon;
