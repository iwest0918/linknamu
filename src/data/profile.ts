export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로. 비워두면 이름 첫 글자로 대체됩니다. */
  avatar?: string;
  links: LinkItem[];
};

// 여기만 수정하면 페이지 내용이 바뀝니다.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  avatar: "",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com", icon: "💻" },
    { id: "blog", title: "블로그", url: "https://example.com/blog", icon: "✍️" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com", icon: "📸" },
    { id: "youtube", title: "YouTube", url: "https://youtube.com", icon: "▶️" },
  ],
};
