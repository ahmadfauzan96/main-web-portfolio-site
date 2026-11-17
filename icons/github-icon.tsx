import type { JSX } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function GithubIcon(): JSX.Element {
  return <FontAwesomeIcon icon={faGithub} />;
}
