import Link from 'next/link';

export default function ArticleCard({ slug, title, tag, excerpt }) {
  return (
    <article className="card">
      <div className="card-img"></div>
      <div className="card-body">
        <span className="tag">{tag}</span>
        <h3>{title}</h3>
        <p>{excerpt}</p>
        <Link href={`/blog/${slug}`} className="read">
          Read more
        </Link>
      </div>
    </article>
  );
}
