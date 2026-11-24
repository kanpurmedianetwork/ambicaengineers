import { IBlogService } from '../../domain/repositories/IBlogService';
import { BlogPost } from '../../domain/entities/BlogPost';
import { blogsData } from '../data/blogs.data';

export class BlogServiceImpl implements IBlogService {
  getAllPosts(): BlogPost[] {
    return blogsData;
  }

  getPostBySlug(slug: string): BlogPost | undefined {
    return blogsData.find((p) => p.slug === slug);
  }

  getPostsByCategory(category: string): BlogPost[] {
    if (!category || category === 'All') return blogsData;
    return blogsData.filter((p) => p.category === category);
  }

  getRelatedPosts(currentSlug: string, count: number = 3): BlogPost[] {
    const current = this.getPostBySlug(currentSlug);
    if (!current) return blogsData.slice(0, count);

    // Prioritize same category first
    const sameCategory = blogsData.filter((p) => p.slug !== currentSlug && p.category === current.category);
    const others = blogsData.filter((p) => p.slug !== currentSlug && p.category !== current.category);
    return [...sameCategory, ...others].slice(0, count);
  }
}

export const blogService = new BlogServiceImpl();
