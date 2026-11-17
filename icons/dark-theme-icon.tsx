import type { JSX } from "react";
import { faMoon } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function DarkThemeIcon(): JSX.Element {
  return <FontAwesomeIcon icon={faMoon} color="#03346E" size="2x" />;
}
