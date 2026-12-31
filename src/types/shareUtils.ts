/** Share links for a page, keyed by network. */
export const generateShareUrls = (url: string) => {
	const u = encodeURIComponent(url);
	return {
		whatsapp: `https://api.whatsapp.com/send?text=${u}`,
		twitter: `https://twitter.com/share?url=${u}`,
		facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
		linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${u}`,
	};
};

export type ShareUrls = ReturnType<typeof generateShareUrls>;
