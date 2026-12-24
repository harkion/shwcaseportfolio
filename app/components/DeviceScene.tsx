import Image from "next/image";
import styles from "./DeviceScene.module.css";

type Props = { src: string; alt: string; tablet?: boolean };

export default function DeviceScene({ src, alt, tablet = false }: Props) {
  return (
    <a href={src} aria-label={`Open full screenshot: ${alt}`}
      className={tablet ? `${styles.stage} ${styles.portrait}` : styles.stage}>
      <div className={tablet ? styles.tablet : styles.laptop} data-device={tablet ? "tablet" : "wide"}>
        <Image src={src} alt={alt} fill sizes={tablet ? "384px" : "(max-width: 850px) 81vw, 688px"} />
      </div>
    </a>
  );
}
