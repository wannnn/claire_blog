import type { Nodes, Root, RootContent } from "mdast";
import type { MdxJsxFlowElement, MdxJsxTextElement } from "mdast-util-mdx-jsx";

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

const GROUPS = ["ImageGallery", "ImageCarousel", "VideoGrid"];

/** Lists the photos (`![caption](src)`) and `<Video src />`s under a node. */
function collectItems(node: Nodes): { src: string; caption?: string }[] {
  if (node.type === "image") {
    return [{ src: node.url, caption: node.alt || undefined }];
  }
  if (isJsx(node) && node.name === "Video") {
    const src = node.attributes.find(
      (attribute) =>
        attribute.type === "mdxJsxAttribute" && attribute.name === "src"
    );
    return [{ src: String(src?.value) }];
  }
  return "children" in node
    ? (node.children as Nodes[]).flatMap(collectItems)
    : [];
}

function isJsx(node: Nodes): node is MdxJsxFlowElement | MdxJsxTextElement {
  return node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement";
}

/** Hands the photos or videos written inside a group to it as one prop. */
function packGroup(node: RootContent): RootContent {
  if (!isJsx(node) || !GROUPS.includes(node.name ?? "")) return node;
  const items = collectItems(node);
  if (items.length === 0) {
    throw new Error(`<${node.name}> 裡面沒有照片或影片`);
  }
  node.attributes.push({
    type: "mdxJsxAttribute",
    name: "items",
    value: JSON.stringify(items),
  });
  node.children = [];
  return node;
}

/** Groups an article into <Section>s, starting a new one at each `---`. */
export default function remarkPostLayout() {
  return (tree: Root) => {
    const sections: RootContent[][] = [[]];
    for (const node of tree.children) {
      if (node.type === "thematicBreak") sections.push([]);
      else sections[sections.length - 1].push(packGroup(unwrap(node)));
    }

    // The photo an article opens with is on screen at once, so load it first.
    const opening = sections.find((children) => children.length > 0)?.[0];
    if (opening?.type === "image") {
      opening.data = { ...opening.data, hProperties: { fetchPriority: "high" } };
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
