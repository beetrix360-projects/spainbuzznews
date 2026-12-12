import { Fragment } from "react";
import type { ArticleBlock } from "@/data/articles";
import { LiveAdSlot } from "@/components/shared/LiveAdSlot";

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  const paragraphIndexes = blocks
    .map((block, index) => (block.type === "paragraph" ? index : -1))
    .filter((index) => index >= 0);
  const inContent1Index = paragraphIndexes[1];
  const inContent2Index = paragraphIndexes[5];

  return (
    <div className="article-body">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <Fragment key={index}>
              <p>{block.text}</p>
              {index === inContent1Index && (
                <LiveAdSlot
                  pageType="article"
                  position="in-content-1"
                  className="my-6 w-full"
                  fullWidth
                />
              )}
              {index === inContent2Index && (
                <LiveAdSlot
                  pageType="article"
                  position="in-content-2"
                  className="my-6 flex flex-col items-center"
                />
              )}
            </Fragment>
          );
        }
        if (block.type === "heading") {
          return block.level === 3 ? (
            <h3 key={index}>{block.text}</h3>
          ) : (
            <h2 key={index}>{block.text}</h2>
          );
        }
        if (block.type === "quote") return <blockquote key={index}><p>{block.text}</p></blockquote>;
        if (block.type === "image") {
          return (
            <figure
              className={
                block.wrap === false
                  ? "article-inline-figure article-inline-figure-nowrap"
                  : "article-inline-figure"
              }
              key={index}
            >
              <img src={block.src} alt={block.alt} loading="lazy" />
              {block.caption && <figcaption>{block.caption}</figcaption>}
            </figure>
          );
        }
        return (
          <ul key={index}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
