import PostCoverImage from "../PostCoverImage";
import PostHeading from "../PostHeading";

export function PostFeatured() {
  const slug = "primeiro-post";
  const postLink = `/post/${slug}`;

  return (
    <section className="grid grid-cols-1 gap-8 mb-12 sm:grid-cols-2 group">
      <PostCoverImage
        linkProps={{
          href: postLink,
        }}
        imageProps={{
          width: 1200,
          height: 720,
          src: "/images/bryen_0.png",
          alt: "oi",
          priority: true,
        }}
      />
      <div>
        <time className="text-sm" dateTime="2025-06-12">
          21/12/20 - 20:20
        </time>
        <PostHeading url={postLink} as="h1">
          Primeiro Post
        </PostHeading>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam aut
          dignissimos porro commodi, sapiente optio! Adipisci, suscipit aut ipsa
          tenetur culpa cum, aliquid provident obcaecati nobis corrupti in? Cum,
          dolore.
        </p>
      </div>
    </section>
  );
}
