import { ImageResponse } from 'next/og'
import { siteConfig } from '@/lib/config'

export const runtime = 'edge'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const title = searchParams.get('title') || siteConfig.name
  const description = searchParams.get('description') || siteConfig.description
  const type = searchParams.get('type') || 'page' // article, project, page

  // Get theme colors based on the earthy theme
  const primaryColor = 'hsl(142, 45%, 28%)'
  const backgroundColor = 'hsl(60, 25%, 98%)'
  const textColor = 'hsl(60, 5%, 12%)'
  const mutedColor = 'hsl(60, 5%, 40%)'

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: backgroundColor,
          padding: '60px',
        }}
      >
        {/* Header with site name and type badge */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              fontSize: '28px',
              fontWeight: 600,
              color: primaryColor,
            }}
          >
            {siteConfig.name}
          </div>
          {type !== 'page' && (
            <div
              style={{
                fontSize: '20px',
                fontWeight: 500,
                color: 'white',
                backgroundColor: primaryColor,
                padding: '8px 20px',
                borderRadius: '20px',
                textTransform: 'capitalize',
              }}
            >
              {type}
            </div>
          )}
        </div>

        {/* Main content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontSize: '56px',
              fontWeight: 700,
              color: textColor,
              lineHeight: 1.2,
              marginBottom: '24px',
              maxWidth: '900px',
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '28px',
              color: mutedColor,
              lineHeight: 1.4,
              maxWidth: '800px',
            }}
          >
            {description}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `2px solid ${primaryColor}`,
            paddingTop: '30px',
          }}
        >
          <div
            style={{
              fontSize: '22px',
              color: mutedColor,
            }}
          >
            {siteConfig.url.replace('https://', '')}
          </div>
          <div
            style={{
              display: 'flex',
              gap: '20px',
            }}
          >
            {siteConfig.categories.slice(0, 3).map((category) => (
              <div
                key={category.slug}
                style={{
                  fontSize: '18px',
                  color: primaryColor,
                  backgroundColor: `${primaryColor}15`,
                  padding: '6px 16px',
                  borderRadius: '12px',
                }}
              >
                {category.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
