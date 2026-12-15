type BrandMarkProps = {
  tone?: "light" | "dark";
  wordmark?: string;
  size?: number;
};

export function BrandMark({
  tone = "light",
  wordmark,
  size = 40,
}: BrandMarkProps) {
  return (
    <span
      className={`a9-brand a9-brand--${tone}`}
      role="img"
      aria-label={
        wordmark
          ? wordmark.toLowerCase().includes("kineo")
            ? wordmark
            : `Kineo ${wordmark}`
          : "Kineo"
      }
    >
      <img
        className="a9-brand-badge"
        src="/kineo-mark.svg"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        style={{ width: size, height: size }}
      />
      {wordmark ? (
        <span className="a9-brand-word" aria-hidden="true">
          {wordmark}
        </span>
      ) : null}
    </span>
  );
}
