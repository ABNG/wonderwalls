type Props = {
  index: number;
  title: string;
  subtitle: string;
  style?: React.CSSProperties;
};

// One trade in the numbered Services list: a rule across the top (like a
// course line), the number in stone ink, then name and description.
const ServiceInfo = ({ index, title, subtitle, style }: Props) => {
  return (
    <li
      data-reveal
      style={style}
      className="flex flex-col gap-3 border-t border-foreground/15 pb-8 pt-6"
    >
      <span
        aria-hidden
        className="font-display text-sm tabular-nums text-stone-ink"
      >
        {String(index).padStart(2, "0")}
      </span>
      <h3 className="font-display text-2xl font-normal leading-tight tracking-[-0.01em] text-foreground">
        {title}
      </h3>
      <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
        {subtitle}
      </p>
    </li>
  );
};

export default ServiceInfo;
