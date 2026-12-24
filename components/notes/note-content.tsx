import type {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
} from "@payloadcms/richtext-lexical";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { cacheLife, cacheTag } from "next/cache";
import {
  RichText,
  type JSXConvertersFunction,
} from "@payloadcms/richtext-lexical/react";
import { linkToHref } from "@/components/notes/converters/internal-link";
import { textWithStyleConverter } from "@/components/notes/converters/text-style";
import { safeHref } from "@/lib/url";
import { CONTENT_CACHE_TAG } from "@/lib/invalidate-content";

type CodeBlockFields = {
  blockType?: string;
  language?: string;
  code?: string;
};

const converters: JSXConvertersFunction<DefaultNodeTypes> = ({
  defaultConverters,
}) => ({
  ...defaultConverters,
  ...textWithStyleConverter,
  link: ({ node, nodesToJSX }) => {
    const linkNode = node as SerializedLinkNode;
    const href = linkToHref(linkNode);
    const children = nodesToJSX({ nodes: node.children });
    if (!href) return <span>{children}</span>;
    const newTab = Boolean(linkNode.fields.newTab);
    return (
      <a
        href={href}
        rel={newTab ? "noopener noreferrer" : undefined}
        target={newTab ? "_blank" : undefined}
      >
        {children}
      </a>
    );
  },
  autolink: ({ node, nodesToJSX }) => {
    const href = safeHref(node.fields.url);
    const children = nodesToJSX({ nodes: node.children });
    if (!href) return <span>{children}</span>;
    const newTab = Boolean(node.fields.newTab);
    return (
      <a
        href={href}
        rel={newTab ? "noopener noreferrer" : undefined}
        target={newTab ? "_blank" : undefined}
      >
        {children}
      </a>
    );
  },
  heading: ({ node, nodesToJSX }) => {
    const Tag = node.tag;
    return <Tag>{nodesToJSX({ nodes: node.children })}</Tag>;
  },
  block: ({ node }) => {
    const fields = (node as SerializedBlockNode<CodeBlockFields>).fields;
    if (fields.blockType !== "Code") return null;
    return (
      <pre className="blog-code">
        <code>{fields.code}</code>
      </pre>
    );
  },
});

export async function NoteContent({
  content,
}: {
  content: SerializedEditorState;
}) {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAG);

  return (
    <div className="note-content">
      <RichText data={content} converters={converters} />
    </div>
  );
}
