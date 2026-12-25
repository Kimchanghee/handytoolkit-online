// FAQ and guide copy for the home page and the tool list. The visible FAQ and the FAQPage JSON-LD both use these arrays.
import posts from '../../scripts/blog-src/posts.json';

export type Faq = [string, string][];
const pick = <T,>(locale: string, v: { ko: T; en: T }): T => (locale === 'en' ? v.en : v.ko);

const HOME = {
  ko: {
    title: '설치 없이 브라우저에서 바로 쓰는 도구',
    text: '프로그램을 설치하거나 가입하기에는 번거로운 작은 작업을 위해 만든 사이트입니다. API 응답을 읽기 좋게 정리하는 JSON 포맷터, 로그인 토큰의 만료 시각을 확인하는 JWT 디코더, 포스터에 넣을 QR 코드 생성기처럼 하나의 작업을 바로 끝내는 도구를 모았습니다. 도구마다 사용 순서와 실제 입력·출력 예시, 할 수 없는 일까지 적어 두었습니다.',
    faq: [
      ['HandyTools의 도구는 모두 무료인가요?', '네. 8가지 도구 모두 무료이며 사용 횟수 제한이나 유료 기능이 없습니다. 운영 비용은 광고로 충당합니다.'],
      ['회원가입이나 프로그램 설치가 필요한가요?', '아니요. 페이지를 열면 바로 쓸 수 있습니다. 계정 기능이 없고, 최신 버전의 크롬, 엣지, 사파리, 파이어폭스에서 동작합니다.'],
      ['입력한 내용이 서버로 전송되나요?', '도구에 입력한 텍스트와 결과는 브라우저 안에서만 처리되고 서버로 보내지 않습니다. 다만 방문 통계와 광고를 위한 외부 스크립트는 불러오며, 자세한 내용은 개인정보 처리방침에 적혀 있습니다.'],
      ['휴대전화에서도 쓸 수 있나요?', '네. 화면 크기에 맞춰 배치가 바뀌므로 휴대전화와 태블릿에서도 같은 도구를 쓸 수 있습니다. 긴 JSON을 비교하는 작업은 넓은 화면이 편합니다.'],
      ['어떤 도구부터 써 보면 좋을까요?', 'API 응답을 다룬다면 JSON 포맷터, 로그인 문제를 찾는다면 JWT 디코더, 새 계정을 만든다면 비밀번호 생성기가 알맞습니다. 도구 목록에서 이름이나 용도로 검색할 수도 있습니다.'],
    ] as Faq,
  },
  en: {
    title: 'Small jobs, finished in the browser',
    text: 'This site is for tasks that are too small to justify installing software or opening an account. The JSON formatter makes an API response readable, the JWT decoder shows when a login token expires, and the QR code generator produces a file ready for a poster. Each tool page explains the steps, shows real input and output, and says plainly what the tool cannot do.',
    faq: [
      ['Are all the tools free?', 'Yes. All 8 tools are free, with no usage limit and no paid tier. Advertising covers the running costs.'],
      ['Do I need an account or an install?', 'No. Open a page and start using it. There are no accounts, and the tools work in current versions of Chrome, Edge, Safari and Firefox.'],
      ['Is what I type sent to a server?', 'Text you enter and the results are processed only in your browser and are not sent to our server. The pages do load third-party scripts for visitor statistics and advertising, as described in the privacy policy.'],
      ['Do the tools work on a phone?', 'Yes. The layout adapts to phones and tablets, and every tool is available there. A wider screen is more comfortable for comparing long JSON.'],
      ['Which tool should I start with?', 'Use the JSON formatter for API responses, the JWT decoder for login problems and the password generator for new accounts. You can also search the tool list by name or purpose.'],
    ] as Faq,
  },
};

const LIST = {
  ko: {
    heading: '무료 온라인 도구 목록',
    intro: '개발과 문서 작업에 자주 쓰는 무료 온라인 도구 8종을 용도별로 정리했습니다. 텍스트를 읽거나 바꾸려면 JSON 포맷터, Base64 인코더, JWT 디코더를, 새 값을 만들려면 QR 코드·비밀번호·UUID·해시 생성기를, 디자인 색을 맞추려면 색상 변환기를 고르세요.',
    faq: [
      ['JSON 포맷터와 JWT 디코더는 어떻게 다른가요?', 'JSON 포맷터는 중괄호로 시작하는 JSON 텍스트를 검사하고 정리합니다. JWT 디코더는 점으로 나뉜 로그인 토큰을 풀어 그 안의 JSON을 보여 줍니다. eyJ로 시작하는 긴 문자열이라면 JWT 디코더를 쓰세요.'],
      ['Base64와 해시는 무엇이 다른가요?', 'Base64는 누구나 원래 값으로 되돌릴 수 있는 표기 방식입니다. 해시는 되돌릴 수 없는 고정 길이의 요약값입니다. 데이터를 옮길 때는 Base64, 내용이 같은지 확인할 때는 해시를 씁니다.'],
      ['비밀번호 생성기와 UUID 생성기는 언제 구분해서 쓰나요?', '로그인에 쓸 비밀 값은 비밀번호 생성기로, 데이터나 로그를 구별할 이름표는 UUID 생성기로 만드세요. UUID는 공개될 수 있는 식별자이므로 비밀번호 대신 쓰면 안 됩니다.'],
      ['파일도 올려서 변환할 수 있나요?', '아니요. 현재 도구는 모두 텍스트나 색상 값을 입력받습니다. QR 코드는 PNG와 SVG 파일로 내려받을 수 있습니다.'],
    ] as Faq,
  },
  en: {
    heading: 'Free online tools',
    intro: 'Eight free online tools for development and everyday office work, grouped by purpose. To read or convert text, use the JSON formatter, Base64 encoder or JWT decoder. To create new values, use the QR code, password, UUID and hash generators. To match design colors, use the color converter.',
    faq: [
      ['What is the difference between the JSON formatter and the JWT decoder?', 'The JSON formatter checks and tidies JSON text, which usually starts with a brace. The JWT decoder unpacks a login token made of parts separated by dots and shows the JSON inside. If you have a long string starting with eyJ, use the JWT decoder.'],
      ['How is Base64 different from a hash?', 'Base64 is a notation that anyone can turn back into the original. A hash is a fixed-length summary that cannot be reversed. Use Base64 to move data around and a hash to confirm that two texts are the same.'],
      ['When should I use a password instead of a UUID?', 'Use the password generator for a secret that protects a login, and the UUID generator for a label that identifies a record or log entry. UUIDs may be visible to others, so never use one as a password.'],
      ['Can I upload a file?', 'No. The current tools accept text or color values. QR codes can be downloaded as PNG and SVG files.'],
    ] as Faq,
  },
};

export const homeCopy = (locale: string) => pick(locale, HOME);
export const listCopy = (locale: string) => pick(locale, LIST);

export interface PostLink { slug: string; href: string; title: string; summary: string }
/** Blog posts in the page language; titles come from the same posts.json that builds the static blog. */
export function postLinks(locale: string, slugs?: string[]): PostLink[] {
  const en = locale === 'en';
  const all = posts.posts.map((p) => ({ slug: p.slug, href: `${en ? '' : '/ko'}/blog/${p.slug}/`, title: en ? p.title : p.title_ko, summary: en ? p.desc : p.desc_ko }));
  return slugs ? slugs.flatMap((s) => all.filter((p) => p.slug === s)) : all;
}
