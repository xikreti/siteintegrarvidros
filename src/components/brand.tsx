import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/company";
import styles from "./shell.module.css";

export function Brand() {
  return (
    <Link href="/" className={styles.brand} aria-label={`${company.name} — início`}>
      <Image src="/marca.png" width={46} height={33} alt="" />
      <span aria-hidden="true" className={styles.wordmark}>
        <strong>Integrar</strong><small>Vidros e Esquadrias</small>
      </span>
    </Link>
  );
}
