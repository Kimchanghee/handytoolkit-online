import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import PolicyPage from '@/components/PolicyPage';
import { CONTACT_EMAIL, ORG_ID, SITE, jsonLdScript } from '@/lib/seo';

// Korean only: no English version of this page is published.
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'ko' }];

interface Props { params: Promise<{ locale: string }> }

const UPDATED = '2026-12-25';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const title = '계산 기준과 한계';
  const description = 'HandyTools의 8개 도구가 무엇을 계산하고 무엇을 하지 않는지, 결과를 어떤 기준으로 검증했는지, 광고와 제휴가 결과에 영향을 주지 않는 이유를 안내합니다.';
  return {
    title,
    description,
    alternates: { canonical: `/${locale}/methodology` },
    openGraph: { title, description, url: `${SITE}/${locale}/methodology`, siteName: 'HandyTools', locale: 'ko_KR', type: 'website', images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'HandyTools - 무료 온라인 도구 모음' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  };
}

export default async function Methodology({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const url = `${SITE}/${locale}/methodology`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#page`,
    url,
    name: '계산 기준과 한계',
    inLanguage: 'ko',
    dateModified: UPDATED,
    publisher: { '@id': ORG_ID },
  };
  return (
    <PolicyPage locale={locale} title="계산 기준과 한계">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(ld) }} />
      <p>최종 갱신: {UPDATED}</p>

      <p>
        HandyTools는 일상에서 자주 쓰는 변환·검증 작업을 브라우저에서 바로 처리하는 도구 모음입니다. 이 페이지는 각 도구가
        실제로 무엇을 계산하고 무엇을 계산하지 않는지, 결과를 어떤 방식으로 확인했는지 정리한 것입니다. 도구마다 결과가
        달라지는 조건을 함께 적어 두었으니, 중요한 작업에 쓰기 전에 한 번 읽어 주세요.
      </p>

      <h2>도구는 어디에서 동작하나요</h2>
      <p>
        모든 변환과 계산은 이용자의 브라우저 안에서 실행됩니다. 입력한 JSON, JWT, 비밀번호, 해시 대상 문자열, 색상 값은
        서버로 전송되지 않고 저장되지도 않습니다. QR 코드 생성처럼 이미지 처리가 필요한 기능도 브라우저에서 만들어집니다.
        서버는 정적 파일을 전달하는 역할만 하며, 계정과 로그인 기능은 없습니다.
      </p>

      <h2>도구별 계산 방식과 한계</h2>
      <p>
        <strong>JSON 포맷터</strong>는 입력한 문자열을 자바스크립트 JSON 파서로 읽어 문법 오류를 알려주고 들여쓰기를 적용합니다.
        파서가 받아들이는 범위는 브라우저 표준을 따르며, 주석이 포함된 JSONC나 JSON5는 오류로 표시됩니다.
      </p>
      <p>
        <strong>JWT 디코더</strong>는 토큰을 헤더·페이로드·서명으로 나눠 Base64URL로 해독합니다. 서명을 검증하지는 않으므로
        화면에 표시된 내용이 유효하다는 뜻은 아닙니다. 비밀 키가 필요한 검증은 서버에서 해야 합니다.
      </p>
      <p>
        <strong>Base64 인코더·디코더</strong>는 UTF-8 문자열을 표준 Base64로 변환합니다. 이메일용 MIME 줄바꿈이나 URL-safe
        변형(-, _)은 입력에 따라 결과가 달라질 수 있으므로, 다른 시스템과 주고받을 때는 인코딩 방식을 확인하세요.
      </p>
      <p>
        <strong>QR 코드 생성기</strong>는 입력한 텍스트를 오류 정정 수준과 크기 설정에 따라 이미지로 만듭니다. 생성된 QR은
        브라우저에서만 만들어지며, 인쇄 크기와 대비에 따라 인식률이 달라집니다.
      </p>
      <p>
        <strong>비밀번호 생성기</strong>는 브라우저의 암호학적 난수(crypto.getRandomValues)로 문자를 뽑습니다. 길이와 문자
        조합을 이용자가 정하며, 생성된 비밀번호는 어디에도 저장되지 않으므로 반드시 비밀번호 관리자에 보관해야 합니다.
      </p>
      <p>
        <strong>UUID 생성기</strong>는 무작위 v4와 생성 시각순으로 정렬되는 v7, 모든 자리가 0인 nil UUID를 만듭니다. 표준 형식(8-4-4-4-12)을 따르며, v4와 v7은 같은 값이 다시 나올
        가능성은 실질적으로 없습니다.
      </p>
      <p>
        <strong>해시 계산기</strong>는 MD5, SHA-1, SHA-256, SHA-384, SHA-512를 지원합니다. 해시는 단방향이므로 원문을 복원할 수 없고, 같은
        입력은 항상 같은 결과가 나옵니다. 비밀번호 저장용으로는 솔트와 반복이 포함된 별도 알고리즘(bcrypt, Argon2)을 써야 합니다.
      </p>
      <p>
        <strong>색상 변환기</strong>는 HEX, RGB, HSL 값을 상호 변환합니다. 표시되는 값은 반올림된 근사치이며, 인쇄물의 색상은
        모니터와 다르게 나올 수 있습니다.
      </p>

      <h2>결과를 어떻게 확인했나요</h2>
      <p>
        각 도구는 대표 입력에 대해 알려진 정답과 비교하는 방식으로 확인했습니다. 예를 들어 해시는 공개된 테스트 벡터와,
        Base64는 표준 문서의 예제와 대조했습니다. 다만 모든 경계값과 브라우저별 예외를 자동으로 검증하지는 않으며, 결과는
        참고용입니다. 금전·법률·의료 판단을 대신하지 않습니다.
      </p>

      <h2>광고와 제휴 링크</h2>
      <p>
        사이트 운영 비용을 위해 일부 페이지에 제3자 광고가 표시될 수 있습니다. 광고는 도구의 계산 결과나 표시 순서에 영향을
        주지 않으며, 광고로 보이는 영역에는 라벨을 붙입니다. 제휴 링크를 통해 구매가 이뤄지면 이용자에게 추가 비용 없이
        수수료를 받을 수 있지만, 추천 기준은 도구의 유용성이며 대가를 받고 순위를 바꾸지 않습니다.
      </p>

      <h2>값이 바뀌면 어떻게 하나요</h2>
      <p>
        브라우저 표준이나 암호학적 권고가 바뀌면 도구와 이 페이지를 함께 갱신합니다. 이 페이지의 갱신일보다 나중에 바뀐
        내용이 있다면 브라우저·표준 문서의 최신 안내가 우선합니다. 오류를 발견하면 <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        로 알려 주세요. 확인 후 수정하고 갱신일을 함께 올립니다.
      </p>
    </PolicyPage>
  );
}
