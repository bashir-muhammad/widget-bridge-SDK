import { useMemo } from 'react';
import { useWidgetProps } from '../use-widget-props';
import { ArticlePreviewWidgetProps } from '../types';
import { normalizeArticle, parseHostPayload } from './article-helpers';
import { fallback } from './article-helpers';
import FeaturedCard from '../components/featured-card';
import Header from '../components/header';
import Footer from '../components/footer';

import '../index.css';

const DEFAULT_WIDGET_PAYLOAD: ArticlePreviewWidgetProps = {
	article: null,
};

export default function ArticlePreviewWidget() {
	const rawHostPayload = useWidgetProps<ArticlePreviewWidgetProps>(() => DEFAULT_WIDGET_PAYLOAD);
	const hostPayload = useMemo(
		() => parseHostPayload(rawHostPayload) ?? DEFAULT_WIDGET_PAYLOAD,
		[rawHostPayload]
	);

	const isLocalhost =
		typeof window !== 'undefined' &&
		(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

	const article = useMemo(() => {
		if (!hostPayload.article) {
			return isLocalhost ? fallback.article : null;
		}
		console.log('[ArticlePreviewWidget] Article received:', hostPayload.article);
		return normalizeArticle(hostPayload.article);
	}, [hostPayload.article, isLocalhost]);

	return (
		<div className="flex flex-col gap-5 md:gap-6 article-widget px-3 mx-auto" aria-live="polite">
			<Header />
			{article && (
				<>
					<FeaturedCard article={article} />
					<Footer />
				</>
			)}
		</div>
	);
}
