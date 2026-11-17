import type { JSX } from "react";
import { faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ExternalLinkIcon({ dir }: { dir: string }): JSX.Element {
  return <FontAwesomeIcon icon={faExternalLinkAlt} transform={dir === "rtl" ? "flip-h" : ""} />;
}
