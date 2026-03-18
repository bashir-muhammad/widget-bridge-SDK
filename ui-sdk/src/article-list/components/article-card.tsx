import ArrowRightIcon from "../../media/icons/arrow_right.svg?react";

import { Article } from "../../types";

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  console.log("Rendering ArticleCard for:", article);
  return (
    <article className="group flex gap-4 md:gap-6 py-4 md:py-6 border-b-2 border-muted relative">
      <div className="relative h-20 w-20 md:w-28 md:h-28 shrink-0 overflow-hidden rounded-sm transition-[transform_var(--transition)] group-hover:scale-[.96]">
        <img
          src={article.heroUrl || "/placeholder.svg"}
          alt={article.title}
          className="w-full h-full object-cover transition-[transform_var(--transition)] group-hover:scale-108"
        />
      </div>
      <div className="flex flex-col justify-center min-w-0 ml-1 mr-8 md:mr-12">
        <h3 className="text-[18px] md:text-2xl font-bold leading-snug group-hover:theme-entity-accent transition-colors line-clamp-2 order-1">
          {article.title}
        </h3>
        <div className="order-0 text-[12px] md:text-[13px] text-muted-foreground">
          <span className="uppercase">
            {new Date(article.publicationDate)
              .toLocaleDateString("en-GB", { month: "short", year: "numeric" })
              .replace(/\//g, "-")}
          </span>
          <span className="hidden md:inline"> · </span>
          <span className="uppercase hidden md:inline">{article.author}</span>
        </div>
        {article.lead && (
          <p className="hidden md:block mt-1 line-clamp-2 order-2">
            {article.lead}
          </p>
        )}
      </div>
      <span className="ml-auto w-5 overflow-hidden group-hover:w-10 group-hover:text-black transition-all text-muted-foreground absolute right-0 top-1/2 transform -translate-y-1/2 flex justify-end items-center">
        <ArrowRightIcon className="w-12 h-5" />
      </span>
      <a
        href={article.url}
        className="absolute inset-0"
        aria-label={`Read: ${article.title}`}
      >
        <span className="sr-only">{article.title}</span>
      </a>
    </article>
  );
};
export default ArticleCard;
