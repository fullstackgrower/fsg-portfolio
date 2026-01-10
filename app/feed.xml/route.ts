import { siteConfig, absoluteUrl } from '@/lib/config'
import { getAllArticleMeta } from '@/lib/articles'
import { getAllProjectMeta } from '@/lib/projects'

export async function GET() {
  const articles = getAllArticleMeta()
  const projects = getAllProjectMeta()

  const items = [
    ...articles.map((article) => ({
      title: article.title,
      description: article.description,
      url: absoluteUrl(`/articles/${article.slug}`),
      date: new Date(article.date),
      category: 'Article',
    })),
    ...projects.map((project) => ({
      title: project.title,
      description: project.description,
      url: absoluteUrl(`/projects/${project.slug}`),
      date: new Date(project.date),
      category: 'Project',
    })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime())

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <description>${escapeXml(siteConfig.description)}</description>
    <link>${siteConfig.url}</link>
    <atom:link href="${absoluteUrl('/feed.xml')}" rel="self" type="application/rss+xml"/>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <managingEditor>${siteConfig.author.email} (${siteConfig.author.name})</managingEditor>
    <webMaster>${siteConfig.author.email} (${siteConfig.author.name})</webMaster>
    ${items
      .map(
        (item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <description>${escapeXml(item.description)}</description>
      <link>${item.url}</link>
      <guid isPermaLink="true">${item.url}</guid>
      <pubDate>${item.date.toUTCString()}</pubDate>
      <category>${item.category}</category>
    </item>`
      )
      .join('')}
  </channel>
</rss>`

  return new Response(feed, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
