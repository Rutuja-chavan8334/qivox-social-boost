import { Link } from "react-router-dom";

interface PageHeaderProps {
  title: string;
  highlight: string;
  description: string;
  breadcrumb?: string;
}

const PageHeader = ({ title, highlight, description, breadcrumb }: PageHeaderProps) => {
  return (
    <section className="pt-28 pb-16 bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="container mx-auto px-4 text-center">
        {breadcrumb && (
          <div className="text-sm text-muted-foreground mb-4">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{breadcrumb}</span>
          </div>
        )}
        <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
          {title} <span className="text-gradient">{highlight}</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{description}</p>
      </div>
    </section>
  );
};

export default PageHeader;
