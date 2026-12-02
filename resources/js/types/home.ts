export type HomeItem = {
    id: string;
    title: string;
    byline: string;
    content: string;
    excerpt: string;
    imageSrc: string | null;
    imageAlt: string;
    caption: string;
};

export type HomeEventItem = HomeItem & {
    date: string;
    time: string;
    location: string;
};

export type HomePageProps = {
    news: HomeItem[];
    event: HomeEventItem[];
};
