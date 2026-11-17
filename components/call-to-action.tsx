"use client";
import type { JSX, MouseEvent } from "react";
import LinkedinIcon from "@/icons/linkedin-icon";
import GithubIcon from "@/icons/github-icon";
import EmailIcon from "@/icons/email-icon";
import styles from "./call-to-action.module.css";

export default function CallToAction(): JSX.Element {
  function openMailInNewTab(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.open("mailto:92.ahmadfauzanbagaskoro@gmail.com", "mail");
  }

  return (
    <div className={styles.ctas}>
      <a
        href="https://www.linkedin.com/in/ahmad-fauzan-bagaskoro/"
        className={styles.icon}
        target="_blank"
      >
        <LinkedinIcon />
      </a>
      <a href="https://github.com/ahmadfauzan96" className={styles.icon} target="_blank">
        <GithubIcon />
      </a>
      <a
        href="mailto:92.ahmadfauzanbagaskoro@gmail.com"
        onClick={openMailInNewTab}
        className={styles.icon}
      >
        <EmailIcon />
      </a>
    </div>
  );
}
