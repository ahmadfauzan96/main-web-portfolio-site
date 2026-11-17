import type { JSX } from "react";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function EmailIcon(): JSX.Element {
  return <FontAwesomeIcon icon={faEnvelope} />;
}
