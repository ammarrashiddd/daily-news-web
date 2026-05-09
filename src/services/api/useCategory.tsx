import useApi from "./useApi";

interface NewsImage {
  small: string;
  large: string;
}

interface NewsItem {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: NewsImage;
}

interface NewsResponse {
  messages: string;
  total: number;
  data: NewsItem[];
}

export default function useCategory(type: string) {
  const { data, loading, error } = useApi<NewsResponse>(
    `${process.env.NEXT_PUBLIC_INTERNAL_API_URL}/cnn-news/${type}`,
  );

  return { data, loading, error };
}
