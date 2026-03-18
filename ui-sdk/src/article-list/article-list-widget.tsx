import { useMemo } from 'react';
import { useWidgetProps } from '../use-widget-props';
import ArticleCard from './components/article-card';
import FeaturedCard from '../components/featured-card';
import Header from '../components/header';
import Footer from '../components/footer';
import { ArticleListWidgetProps } from '../types';
import { normalizeArticles, getFallbackArticles, parseHostPayload } from './article-helpers';

import '../index.css';

const DEFAULT_WIDGET_PAYLOAD: ArticleListWidgetProps = {
	articles: [],
};

export default function ArticleListWidget() {
	const rawHostPayload = useWidgetProps<ArticleListWidgetProps>(() => DEFAULT_WIDGET_PAYLOAD);
	const hostPayload = useMemo(
		() => parseHostPayload(rawHostPayload) ?? DEFAULT_WIDGET_PAYLOAD,
		[rawHostPayload]
	);

	const articles = useMemo(() => {
		const hasHostArticles = Array.isArray(hostPayload.articles) && hostPayload.articles.length > 0;
		const base = hasHostArticles ? normalizeArticles(hostPayload.articles) : getFallbackArticles();
		return [...base].sort(
			(a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()
		);
	}, [hostPayload.articles]);

	return (
		<section
			className="flex flex-col gap-5 md:gap-6 article-widget px-3 mx-auto"
			aria-live="polite"
		>
			<Header />
			{articles.length > 0 && (
				<>
					<ol>
						{articles.map((article, index) => {
							return (
								<li key={article.slug}>
									{index === 0 ? (
										<FeaturedCard article={article} lineClamp="2" />
									) : (
										<ArticleCard article={article} />
									)}
								</li>
							);
						})}
					</ol>
					<Footer />
				</>
			)}
		</section>
	);
}
