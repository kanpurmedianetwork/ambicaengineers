import { BlogPost } from '../entities/BlogPost';

export interface IBlogService {
  getAllPosts(): BlogPost[];
  getPostBySlug(slug: string): BlogPost | undefined;
  getPostsByCategory(category: string): BlogPost[];
  getRelatedPosts(currentSlug: string, count?: number): BlogPost[];
}
