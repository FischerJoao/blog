import Link from "next/link";

interface PostHeadingProps {
  children: string;
  url: string;
  as?: "h1" | "h2";
}

export default function PostHeading({
  children,
  url,
  as: Tag = "h2",
}: PostHeadingProps) {
  const headingClassMap = {
    h1: "text-2xl/tight mb-4 font-bold sm:text-3xl font-extrabold ",
    h2: "text-2xl/tight mb-4 font-bold sm:text-2xl font-extrabold ",
  };

  return (
    <Tag className={headingClassMap[Tag]}>
      <Link href={url}>{children}</Link>
    </Tag>
  );
}
