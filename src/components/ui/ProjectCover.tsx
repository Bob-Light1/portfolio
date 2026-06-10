import Image from "next/image";
import { ProjectVisual } from "./ProjectVisual";

type ProjectCoverProps = {
  name: string;
  gradient: [string, string];
  coverImage?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Project cover image. Uses a real screenshot when `coverImage` is set,
 * otherwise falls back to the branded gradient placeholder (no broken images).
 */
export function ProjectCover({ name, gradient, coverImage, className = "", priority, sizes }: ProjectCoverProps) {
  if (!coverImage) {
    return <ProjectVisual name={name} gradient={gradient} className={className} />;
  }
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={coverImage}
        alt={name}
        fill
        priority={priority}
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        className="object-cover"
      />
    </div>
  );
}
