import type { Root, RootContent } from "mdast";
import type { MdxJsxFlowElement } from "mdast-util-mdx-jsx";

/** Lifts a lone image, or the text of a quote, out of the <p> Markdown adds. */
function unwrap(node: RootContent): RootContent {
  if (
    node.type === "paragraph" &&
    node.children.length === 1 &&
    node.children[0].type === "image"
  ) {
    return node.children[0];
  }
  if (
    node.type === "blockquote" &&
    node.children.length === 1 &&
    node.children[0].type === "paragraph"
  ) {
    return {
      ...node,
      children: node.children[0].children,
    } as unknown as RootContent;
  }
  return node;
}

/** Groups an article into <Section>s, starting a new one at each `---`. */
export default function remarkPostLayout() {
  return (tree: Root) => {
    const sections: RootContent[][] = [[]];
    for (const node of tree.children) {
      if (node.type === "thematicBreak") sections.push([]);
      else sections[sections.length - 1].push(unwrap(node));
    }

    tree.children = sections
      .filter((children) => children.length > 0)
      .map(
        (children) =>
          ({
            type: "mdxJsxFlowElement",
            name: "Section",
            attributes: [],
            children,
          }) as unknown as MdxJsxFlowElement
      ) as RootContent[];
  };
}
