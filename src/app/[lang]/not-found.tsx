import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl text-pine-deep">Page not found · पृष्ठ नहीं मिला</h1>
      <p className="mt-6 flex justify-center gap-6 font-medium text-rose">
        <Link href="/en" className="hover:underline">
          Home
        </Link>
        <Link href="/hi" lang="hi" className="hover:underline">
          मुख्य पृष्ठ
        </Link>
      </p>
    </div>
  );
}
