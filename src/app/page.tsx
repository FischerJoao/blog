import { Suspense } from "react";
import SpinLoader from "./components/SpinLoader/SpinLoader";
import PostsList from "./components/PostsList/PostsList";
import { Container } from "./components/Container";

export default async function Home() {
  return (
    <>
      <Container>
        <header className="py-8 ">
          <h1 className="text-3xl font-bold underline">Welcome to the Blog</h1>
        </header>
        <Suspense fallback={<SpinLoader />}>
          <PostsList />
        </Suspense>
        <footer className="py-8">
          <h1 className="text-3xl font-bold underline">foooter</h1>
        </footer>
      </Container>
    </>
  );
}
