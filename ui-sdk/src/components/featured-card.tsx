import ArrowRightIcon from '../media/icons/arrow_right.svg?react';
import { Article } from '../types';

interface FeaturedCardProps {
	article: Article;
	headingLevel?: 'h2' | 'h3';
	lineClamp?: 'none' | '1' | '2' | '3' | '4' | '5' | '6';
}

const LINE_CLAMP_CLASSES: Record<NonNullable<FeaturedCardProps['lineClamp']>, string> = {
	none: 'line-clamp-none',
	'1': 'line-clamp-1',
	'2': 'line-clamp-2',
	'3': 'line-clamp-3',
	'4': 'line-clamp-4',
	'5': 'line-clamp-5',
	'6': 'line-clamp-6',
};

const FeaturedCard = ({ article, headingLevel = 'h3', lineClamp = 'none' }: FeaturedCardProps) => {
	const HeadingTag = headingLevel;
	const lineClampClass = LINE_CLAMP_CLASSES[lineClamp] ?? LINE_CLAMP_CLASSES.none;

	return (
		<article className="group relative flex flex-col pb-6 border-b-2 border-muted">
			<div className="relative w-full aspect-video overflow-hidden rounded-sm">
				<img
					src={article.heroUrl || '/placeholder.svg'}
					alt={article.heroAlt || article.title}
					className="w-full h-full object-cover transition-transform group-hover:scale-105"
				/>
			</div>
			<div className="md:mx-6">
				<div className="mt-5 md:mt-8 text-[12px] md:text-[13px] text-muted-foreground uppercase">
					<span>
						{new Date(article.publicationDate).toLocaleDateString('en-GB', {
							month: 'long',
							year: 'numeric',
						})}
					</span>
					<span> · </span>
					<span>{article.author}</span>
				</div>

				<HeadingTag className="mt-2 text-2xl md:text-3xl font-bold leading-snug group-hover:theme-entity-accent transition-colors">
					{article.title}
				</HeadingTag>

				{(article.summary || article.lead) && (
					<p className={`${lineClampClass} md:mt-3`}>{article.summary || article.lead}</p>
				)}
				<div className="mr-auto mt-3 md:mt-8 w-5 overflow-hidden group-hover:w-10 group-hover:text-black transition-all text-muted-foreground flex justify-end items-center">
					<ArrowRightIcon className="w-12 h-5" />
				</div>
			</div>
			<a href={article.url} className="absolute inset-0" aria-label={`Read: ${article.title}`}>
				<span className="sr-only">{article.title}</span>
			</a>
		</article>
	);
};

export default FeaturedCard;
