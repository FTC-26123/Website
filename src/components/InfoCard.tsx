import { ReactNode } from "react";
interface InfoCardProps {
  imagePlaceholder?: ReactNode;
  title: string;
  bulletPoints?: string[];
  description?: string;
}
const InfoCard = ({
  imagePlaceholder,
  title,
  bulletPoints,
  description
}: InfoCardProps) => {
  return <div className="flex flex-col gap-4 h-full member-card">
      {/* Photo Box - Fixed aspect ratio */}
      <div className="flex items-center justify-center">
        <div className="aspect-square w-full overflow-hidden">
          {imagePlaceholder || <div className="w-full h-full bg-secondary flex flex-col items-center justify-center text-muted-foreground">
              <p className="font-mono text-xs uppercase tracking-wider">Photos coming soon</p>
            </div>}
        </div>
      </div>
      
      {/* Title */}
      <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
      
      {/* Orange Box with Bullet Points or Description */}
      {(bulletPoints?.length || description) ? <div className="border-t-2 border-primary pt-5 text-foreground flex-1 leading-relaxed">
        {bulletPoints && bulletPoints.length > 0 ? <ul className="space-y-2">
            {bulletPoints.map((point, index) => <li key={index} className="flex items-start gap-2">
                <span className="mt-1.5">•</span>
                <span className="">{point}</span>
              </li>)}
          </ul> : description ? <p>{description}</p> : <p className="text-primary-foreground/70">Add content here...</p>}
      </div> : null}
    </div>;
};
export default InfoCard;