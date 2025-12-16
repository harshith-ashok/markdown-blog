import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.resolve(__dirname, "../posts");

function getPosts() {
  const categories: Record<string, any[]> = {};

  for (const category of fs.readdirSync(postsDir)) {
    const categoryPath = path.join(postsDir, category);

    categories[category] = fs
      .readdirSync(categoryPath)
      .map((file) => {
        const fullPath = path.join(categoryPath, file);
        const { data } = matter(fs.readFileSync(fullPath, "utf-8"));

        return {
          title: data.title,
          date: data.date,
          category: data.category,
          url: `/posts/${category}/${file.replace(".md", "")}`,
        };
      })
      .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }

  return categories;
}

export default {
  load() {
    return getPosts();
  },
};
