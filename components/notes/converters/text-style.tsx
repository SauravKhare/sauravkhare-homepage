import {
  NodeFormat,
  type SerializedTextNode,
} from "@payloadcms/richtext-lexical";
import type { JSXConverters } from "@payloadcms/richtext-lexical/react";
import type { CSSProperties, ReactNode } from "react";
import { textColorForStyle } from "@/lib/rich-text";

function styleForNode(node: SerializedTextNode): CSSProperties | undefined {
  const color = textColorForStyle(
    node.style,
    (node as { $?: Record<string, string> }).$
  );
  return color ? { color } : undefined;
}

export const textWithStyleConverter: JSXConverters<SerializedTextNode> = {
  text: ({ node }) => {
    let content: ReactNode = node.text;
    const stateStyle = styleForNode(node);

    if (node.format & NodeFormat.IS_BOLD) {
      content = <strong>{content}</strong>;
    }
    if (node.format & NodeFormat.IS_ITALIC) {
      content = <em>{content}</em>;
    }
    if (node.format & NodeFormat.IS_STRIKETHROUGH) {
      content = (
        <span style={{ textDecoration: "line-through" }}>{content}</span>
      );
    }
    if (node.format & NodeFormat.IS_UNDERLINE) {
      content = <span style={{ textDecoration: "underline" }}>{content}</span>;
    }
    if (node.format & NodeFormat.IS_CODE) {
      content = <code>{content}</code>;
    }
    if (node.format & NodeFormat.IS_SUBSCRIPT) {
      content = <sub>{content}</sub>;
    }
    if (node.format & NodeFormat.IS_SUPERSCRIPT) {
      content = <sup>{content}</sup>;
    }

    if (!stateStyle) return content;
    return <span style={stateStyle}>{content}</span>;
  },
};
