import { ImageResponse } from 'next/og'
import { getTranslations } from 'next-intl/server'
import { getCaseStudyMapData } from '@/lib/content/case-studies'
import { placeArtSvg, placeLines } from '@/lib/maps/place-art'
import { projectPoint } from '@/lib/maps/project-point'
import { REGION_I18N_KEY, isRegionCode } from '@/lib/maps/region-codes'
import { CCM } from '@/lib/ccm-colors'

export const revalidate = 3600

const WIDTH = 1200
const HEIGHT = 675

/** Label font: the bold Noto Sans the PDF reader already ships under /public,
 *  fetched from this site once per server instance. Latin only — the image
 *  renderer cannot read the Arabic Noto's ligature tables, so an Arabic page's
 *  picture names just the place (stored in Latin script) and leaves the region
 *  name to the page around it. */
let fonts: Promise<{ name: string; data: ArrayBuffer; weight: 700 }[]> | null = null
function labelFonts(origin: string) {
  fonts ??= fetch(new URL('/vendor/pdf-fonts/NotoSans-Bold.ttf', origin))
    .then(async (res) => {
      if (!res.ok) throw new Error(`label font: ${res.status}`)
      return [{ name: 'Noto Sans', data: await res.arrayBuffer(), weight: 700 as const }]
    })
    .catch((err) => {
      fonts = null
      throw err
    })
  return fonts
}

/**
 * A case study's default picture, used wherever it has no picture of its own
 * (lib/maps/case-study-map.ts): the new map art cropped around its place, a
 * pin on the spot and a label naming the place and region. Approved case
 * studies only; anything else gets a 404.
 */
export async function GET(
  req: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> }
) {
  const { locale, slug } = await params
  const data = await getCaseStudyMapData(slug)
  if (!data) return new Response('Not found', { status: 404 })

  const region = data.region && isRegionCode(data.region) ? data.region : null
  const point = data.point ? projectPoint(data.point.lat, data.point.lng) : null
  const svg = placeArtSvg({ region, point, width: WIDTH })
  const tRegions = await getTranslations({ locale, namespace: 'navigation.regions' })
  const rtl = locale === 'ar'
  const regionName = region && !rtl ? tRegions(REGION_I18N_KEY[region]) : null
  const fontList = await labelFonts(req.url).catch(() => undefined)

  const response = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: CCM.midnight }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain <img> */}
        <img src={`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`} width={WIDTH} height={HEIGHT} alt="" />
        {(data.place || regionName) && (
          <div
            style={{
              position: 'absolute',
              bottom: 48,
              ...(rtl ? { right: 48 } : { left: 48 }),
              maxWidth: 820,
              fontFamily: '"Noto Sans"',
              display: 'flex',
              flexDirection: 'column',
              alignItems: rtl ? 'flex-end' : 'flex-start',
              padding: '18px 28px',
              borderRadius: 18,
              background: CCM.gold,
              color: CCM.midnight,
            }}
          >
            {data.place && (
              placeLines(data.place).map((line, i, lines) => (
                <div key={i} style={{ display: 'flex', whiteSpace: 'nowrap', fontSize: lines.length > 1 || line.length > 24 ? 38 : 46, fontWeight: 700, lineHeight: 1.2 }}>
                  {line}
                </div>
              ))
            )}
            {regionName && (
              <div style={{ display: 'flex', marginTop: data.place ? 8 : 0, fontSize: 24, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>
                {regionName}
              </div>
            )}
          </div>
        )}
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts: fontList },
  )
  response.headers.set('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
  return response
}
