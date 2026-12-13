import StickyTOC from '../../components/blog/StickyTOC';
import ReadingProgress from '../../components/blog/ReadingProgress';
import ArticleBreadcrumbs from '../../components/blog/ArticleBreadcrumbs';
import { ARTICLE_SHELL_CSS } from '../../components/blog/articleShellCss';

// Glossary (owner via Koka, 13.12.2026): the same article shell as /news and /blog: breadcrumbs, two-column
// "On this page" rail, numbered sections, reading-progress bar, H1 size. The /glossary hub has no
// article hero or sections, so the shell rules and the rail stay off there.
export default function GlossaryLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="blog-shell">
      <style dangerouslySetInnerHTML={{ __html: ARTICLE_SHELL_CSS }} />
      <ReadingProgress />
      <main>{children}</main>
      <StickyTOC />
      <ArticleBreadcrumbs />
    </div>
  );
}
