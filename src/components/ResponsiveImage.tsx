import { site } from '../utilities/catalog.ts';
import { asset } from '../utilities/paths.ts';

interface Props {
  name: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  position?: string;
  decorative?: boolean;
}

/** Editorial image with webp/jpg srcsets and a blurred inline placeholder; a navy gradient if missing. */
export function ResponsiveImage({ name, sizes, className = '', priority = false, position = 'center', decorative = false }: Props) {
  const img = site.images[name];
  if (!img) {
    return <div className={`bg-[radial-gradient(120%_120%_at_80%_20%,#26315a_0%,#0b1220_60%)] ${className}`} aria-hidden="true" />;
  }
  const srcset = (list: { url: string; w: number }[]) => list.map((v) => `${asset(v.url)} ${v.w}w`).join(', ');
  const fallback = img.jpg[Math.min(1, img.jpg.length - 1)];
  return (
    <picture>
      <source type="image/webp" srcSet={srcset(img.webp)} sizes={sizes} />
      <img
        src={asset(fallback.url)}
        srcSet={srcset(img.jpg)}
        sizes={sizes}
        alt={decorative ? '' : img.alt}
        width={img.width}
        height={img.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`object-cover ${className}`}
        style={{
          objectPosition: position,
          backgroundImage: img.placeholder ? `url(${img.placeholder})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: position,
        }}
      />
    </picture>
  );
}
