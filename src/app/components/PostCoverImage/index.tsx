import Image from "next/image";
import Link from "next/link";

type PostCoverImageProps = {
  imageProps: React.ComponentProps<typeof Image>;
  linkProps: React.ComponentProps<typeof Link>;

  //PEGO AS PROPRIEDADES DIRETO TODAS SEM PRECISAR FICAR PASSANDO MANUAL
};

export default function PostCoverImage({
  imageProps,
  linkProps,
}: PostCoverImageProps) {
  return (
    <Link {...linkProps} className="w-full h-full overflow-hidden rounded-2xl">
      <Image
        {...imageProps}
        className="w-full h-full group-hover:scale-105 object-cover object-center transition-transform duration-300 ease-in-out "
        alt={imageProps.alt}
        width={1200}
        height={720}
        priority
      />
    </Link>
  );
}
