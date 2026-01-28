import { Suspense } from "react";
import SpinLoader from "./components/SpinLoader";
import PostsList from "./components/PostsList";
import { Container } from "./components/Container";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Link from "next/link";
import Image from "next/image";
import PostHeading from "./components/PostHeading";
import PostCoverImage from "./components/PostCoverImage";
import { PostFeatured } from "./components/PostFeatured";

export default async function Home() {
  return (
    <>
      <Container>
        <Header />
        <Suspense fallback={<SpinLoader />}>
          <PostFeatured />
        </Suspense>
        <Suspense fallback={<SpinLoader />}>
          <PostsList />
        </Suspense>
        <Footer />
      </Container>
    </>
  );
}
