<script setup>
import { data as posts } from './.vitepress/posts.data'
</script>

# Categories

<div v-for="(items, category) in posts" :key="category">
  <h2>{{ category }}</h2>
  <ul>
    <li v-for="post in items" :key="post.url">
      <a :href="post.url">{{ post.title }}</a> – {{ post.date }}
    </li>
  </ul>
</div>
