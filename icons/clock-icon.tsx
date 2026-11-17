import type { JSX } from "react";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ClockIcon(): JSX.Element {
  return <FontAwesomeIcon icon={faClock} />;
}
