import type { JSX } from "react";
import { faSun } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function LightThemeIcon(): JSX.Element {
  return <FontAwesomeIcon icon={faSun} color="#E2E2B6" size="2x" />;
}
