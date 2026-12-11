import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:translate-y-0 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
    >
      {link.icon && (
        <span aria-hidden className="text-xl">
          {link.icon}
        </span>
      )}
      <span className="flex-1 text-center">{link.title}</span>
      {/* 아이콘과 균형을 맞추기 위한 여백 */}
      {link.icon && <span aria-hidden className="w-6" />}
    </a>
  );
}
