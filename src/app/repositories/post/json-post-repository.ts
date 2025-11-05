import { PostModel } from "@/models/post/post-model";
import { PostRepository } from "./post-repository";
import { resolve } from "path";
import { readFile } from "fs/promises";
import { error } from "console";
const ROOT_DIR = process.cwd();
const JSON_POST_FILE_PATH = resolve(
  ROOT_DIR,
  "src",
  "db",
  "seed",
  "posts.json"
);

const SIMULATE = 0;

export class JsonPostRepository implements PostRepository {
  async simulateDelay() {
    return new Promise((resolve) => setTimeout(resolve, SIMULATE));
  }

  private async readFromDisk(): Promise<PostModel[]> {
    const jsonContent = await readFile(JSON_POST_FILE_PATH, "utf-8");
    const parsedJson = JSON.parse(jsonContent);
    const { posts } = parsedJson; //ou const posts = parsedJson.posts
    return posts;
  }

  async findAll(): Promise<PostModel[]> {
    await this.simulateDelay();
    const posts = await this.readFromDisk();
    return posts;
  }

  async findById(id: string): Promise<PostModel> {
    await this.simulateDelay();

    const posts = await this.findAll();
    const post = posts.find((post) => post.id === id);

    if (!post) throw new Error("Post não encontrado");
    return post;
  }
}

export const postRepository = new JsonPostRepository();
