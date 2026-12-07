import { isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import "./markdown.css";

function languageOf(children: ReactNode): string | undefined {
  if (!isValidElement<{ className?: string }>(children)) return undefined;
  return /language-([\w-]+)/.exec(children.props.className ?? "")?.[1];
}

// Props are picked explicitly so react-markdown's `node` prop never reaches the DOM.
const components: Components = {
  // The page title is the only H1; demote any H1 written in the body.
  h1: ({ id, children }) => <h2 id={id}>{children}</h2>,
  pre: ({ children }) => {
    const language = languageOf(children);
    return (
      <div className="code-block">
        {language && <span className="code-language">{language}</span>}
        <pre tabIndex={0} role="region" aria-label={language ? `${language} 코드` : "코드"}>
          {children}
        </pre>
      </div>
    );
  },
  table: ({ children }) => (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="표">
      <table>{children}</table>
    </div>
  ),
  // eslint-disable-next-line @next/next/no-img-element -- Markdown images have no known dimensions.
  img: ({ src, alt, title }) => <img src={src} alt={alt ?? ""} title={title} loading="lazy" />,
};

/** Renders article Markdown (GFM, no raw HTML) with server-side syntax highlighting. */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="article-body">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
