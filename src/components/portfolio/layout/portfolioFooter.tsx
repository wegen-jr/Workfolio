
interface PortfolioFooterProps {
  name: string;
}

export default function PortfolioFooter({ name }: PortfolioFooterProps) {
  return (
    <footer className="border-t border-[var(--portfolio-border)] px-6 py-8 sm:px-10 lg:px-16">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-[var(--portfolio-muted)]">
          © {new Date().getFullYear()} {name}. All rights reserved.
        </p>

        <a
          href="#home"
          className="text-sm font-medium text-[var(--portfolio-accent)] transition-opacity hover:opacity-70"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
