import styles from "./EventItem.module.scss";

export default function EventItem({ title, year, status, image }) {
  return (
    <div className={styles.cmsCard}>
      <div className={styles.cmsThumb}>
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className={styles.cmsBody}>
        <h4 className={styles.cmsTitle}>{title}</h4>
        <div className={styles.cmsMeta}>
          <span>{year}</span>
          <span
            className={status === "Đã đăng" ? styles.published : styles.draft}
          >
            {status}
          </span>
        </div>
      </div>
    </div>
  );
}
