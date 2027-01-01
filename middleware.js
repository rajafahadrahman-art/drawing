// Auto-publish gate: Day 5 to Day 10 tutorials return 404 until their publish time (PKT = UTC+5).
const SCHEDULE = {
  'kitten-drawing': '2026-12-26T07:00:00Z',
  'husky-drawing': '2026-12-26T11:00:00Z',
  'triceratops-drawing': '2026-12-26T15:00:00Z',
  'paw-print-drawing': '2026-12-26T19:00:00Z',
  'capybara-drawing': '2026-12-26T23:00:00Z',
  'panda-drawing-easy': '2026-12-27T07:00:00Z',
  'rooster-drawing': '2026-12-27T11:00:00Z',
  'corgi-drawing': '2026-12-27T15:00:00Z',
  'ferret-drawing': '2026-12-27T19:00:00Z',
  'beaver-drawing': '2026-12-27T23:00:00Z',
  'cat-paw-drawing': '2026-12-28T07:00:00Z',
  'horse-head-drawing': '2026-12-28T11:00:00Z',
  'snow-leopard-drawing': '2026-12-28T15:00:00Z',
  'leopard-drawing': '2026-12-28T19:00:00Z',
  'lamb-drawing': '2026-12-28T23:00:00Z',
  'cow-skull-drawing': '2026-12-29T07:00:00Z',
  'cobra-drawing': '2026-12-29T11:00:00Z',
  'deer-skull-drawing': '2026-12-29T15:00:00Z',
  'cartoon-dog-drawing': '2026-12-29T19:00:00Z',
  'rhino-drawing': '2026-12-29T23:00:00Z',
  'elk-drawing': '2026-12-30T07:00:00Z',
  'grizzly-bear-drawing': '2026-12-30T11:00:00Z',
  'bobcat-drawing': '2026-12-30T15:00:00Z',
  'bearded-dragon-drawing': '2026-12-30T19:00:00Z',
  'pitbull-drawing': '2026-12-30T23:00:00Z',
  'spinosaurus-drawing': '2027-01-01T07:00:00Z',
  'chihuahua-drawing': '2027-01-01T11:00:00Z',
  'french-bulldog-drawing': '2027-01-01T15:00:00Z',
  'armadillo-drawing': '2027-01-01T19:00:00Z',
  'llama-drawing': '2027-01-01T23:00:00Z',
};
export default function middleware(request) {
  const { pathname } = new URL(request.url);
  for (const [slug, when] of Object.entries(SCHEDULE)) {
    const gated =
      pathname === `/${slug}` ||
      pathname.startsWith(`/${slug}/`) ||
      pathname.startsWith(`/images/tutorials/${slug}/`) ||
      pathname.startsWith(`/worksheets/${slug}-worksheet`) ||
      pathname.startsWith(`/worksheets/previews/${slug}-worksheet`);
    if (gated && Date.now() < Date.parse(when)) {
      return new Response('Not found', {
        status: 404,
        headers: { 'content-type': 'text/plain', 'x-robots-tag': 'noindex', 'cache-control': 'no-store' },
      });
    }
  }
}
export const config = {
  matcher: [
    '/kitten-drawing/:path*', '/husky-drawing/:path*', '/triceratops-drawing/:path*',
    '/paw-print-drawing/:path*', '/capybara-drawing/:path*',
    '/panda-drawing-easy/:path*', '/rooster-drawing/:path*', '/corgi-drawing/:path*',
    '/ferret-drawing/:path*', '/beaver-drawing/:path*', '/leopard-drawing/:path*', '/lamb-drawing/:path*', '/snow-leopard-drawing/:path*', '/horse-head-drawing/:path*', '/cat-paw-drawing/:path*',
    '/images/tutorials/kitten-drawing/:path*', '/images/tutorials/husky-drawing/:path*',
    '/images/tutorials/triceratops-drawing/:path*', '/images/tutorials/paw-print-drawing/:path*',
    '/images/tutorials/capybara-drawing/:path*',
    '/images/tutorials/panda-drawing-easy/:path*', '/images/tutorials/rooster-drawing/:path*',
    '/images/tutorials/corgi-drawing/:path*', '/images/tutorials/ferret-drawing/:path*',
    '/images/tutorials/beaver-drawing/:path*', '/images/tutorials/leopard-drawing/:path*', '/images/tutorials/lamb-drawing/:path*', '/images/tutorials/snow-leopard-drawing/:path*', '/images/tutorials/horse-head-drawing/:path*', '/images/tutorials/cat-paw-drawing/:path*',
    '/cow-skull-drawing/:path*', '/cobra-drawing/:path*', '/deer-skull-drawing/:path*', '/cartoon-dog-drawing/:path*', '/rhino-drawing/:path*',
    '/images/tutorials/cow-skull-drawing/:path*', '/images/tutorials/cobra-drawing/:path*', '/images/tutorials/deer-skull-drawing/:path*', '/images/tutorials/cartoon-dog-drawing/:path*', '/images/tutorials/rhino-drawing/:path*',
    '/(elk|grizzly-bear|bobcat|bearded-dragon|pitbull)-drawing/:path*',
    '/images/tutorials/(elk|grizzly-bear|bobcat|bearded-dragon|pitbull)-drawing/:path*',
    '/(spinosaurus|chihuahua|french-bulldog|armadillo|llama)-drawing/:path*',
    '/images/tutorials/(spinosaurus|chihuahua|french-bulldog|armadillo|llama)-drawing/:path*',
    '/worksheets/:path*',
  ],
};

// Day 10 redeploy.
