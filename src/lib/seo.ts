// Per-tool SEO/AEO content (Korean). Statements describe what the tools in src/tools/* actually do.
export const SITE = 'https://handytoolkit.online';
export const ORG_ID = `${SITE}/#organization`;
export const SITE_ID = `${SITE}/#website`;
export const SEO_DATE = '2026-12-24';
export const CONTACT_EMAIL = 'hello@handytoolkit.online';

export interface ToolSeo {
  title: string;
  description: string;
  answer: string;
  faq: [string, string][];
}

export const TOOL_SEO: Record<string, ToolSeo> = {
  'json-formatter': {
    title: 'JSON 포매터·검증기 | 붙여넣기만 하면 바로 정리 - HandyTools',
    description:
      'JSON 문법을 검증하고 들여쓰기로 보기 좋게 정리합니다. API 응답, 설정 파일, 웹훅 페이로드를 붙여넣으면 브라우저 안에서만 처리되며 서버로 전송되지 않습니다.',
    answer: 'JSON을 붙여넣으면 문법 오류를 확인하고 읽기 쉬운 형태로 정리해 주며, 모든 처리는 브라우저 안에서 이뤄집니다.',
    faq: [
      ['JSON 포매터는 무엇을 하나요?', '입력한 JSON이 올바른 문법인지 검증하고, 들여쓰기가 적용된 읽기 쉬운 형태로 정리합니다.'],
      ['JSON 파싱 오류가 나면 무엇부터 확인하나요?', '따옴표 누락, 마지막 쉼표, HTML 엔티티가 섞여 들어온 부분을 가장 먼저 확인하세요.'],
      ['입력한 JSON이 서버로 전송되나요?', '아니요. 이 도구는 브라우저 안에서만 동작하며 입력 내용을 서버로 보내지 않습니다.'],
      ['민감한 데이터를 넣어도 되나요?', '처리는 로컬에서 이뤄지지만, 정리한 결과를 스크린샷이나 채팅으로 공유할 때 토큰과 비밀번호는 지우는 것이 안전합니다.'],
    ],
  },
  'base64-encoder-decoder': {
    title: 'Base64 인코더·디코더 | 텍스트 변환 도구 - HandyTools',
    description:
      '텍스트를 Base64로 인코딩하거나 Base64 문자열을 일반 텍스트로 복원합니다. 테스트 데이터, JWT 구간, 데이터 URI 확인에 쓰며 모든 처리는 브라우저에서만 이뤄집니다.',
    answer: '텍스트를 Base64로 바꾸거나 Base64 문자열을 읽을 수 있는 텍스트로 되돌리며, 처리는 브라우저에서만 이뤄집니다.',
    faq: [
      ['Base64 인코딩은 암호화인가요?', '아니요. Base64는 데이터를 문자로 표현하는 방식일 뿐이라 누구나 되돌릴 수 있으며 보안 수단이 아닙니다.'],
      ['인코딩과 디코딩은 언제 쓰나요?', '일반 텍스트를 Base64 문자열로 만들 때는 인코딩, 받은 Base64 값을 읽을 수 있는 텍스트로 확인할 때는 디코딩을 씁니다.'],
      ['큰 파일도 변환할 수 있나요?', '짧은 텍스트와 개발용 조각에 적합합니다. 바이너리 파일은 원본 프로그램이 만든 Base64가 올바른지 먼저 확인하세요.'],
      ['입력한 값이 서버로 전송되나요?', '아니요. 모든 변환은 브라우저 안에서 처리됩니다.'],
    ],
  },
  'jwt-decoder': {
    title: 'JWT 디코더 | 토큰 헤더·페이로드 확인 - HandyTools',
    description:
      'JWT 토큰의 헤더와 페이로드(exp, iat, aud, iss 등 클레임)를 브라우저 안에서 안전하게 확인합니다. 서명 검증은 하지 않으며 입력한 토큰은 서버로 전송되지 않습니다.',
    answer: 'JWT를 붙여넣으면 헤더와 페이로드 클레임을 읽을 수 있게 풀어 보여 주며, 서명 검증은 하지 않습니다.',
    faq: [
      ['JWT 디코더는 무엇을 보여 주나요?', '토큰의 헤더와 페이로드를 풀어서 exp(만료), iat(발급), aud(대상), iss(발급자) 같은 클레임을 읽을 수 있게 보여 줍니다.'],
      ['디코딩되면 유효한 토큰인가요?', '아니요. 디코딩은 내용을 읽는 것일 뿐이며 서명 검증은 백엔드에서 해야 합니다.'],
      ['토큰이 서버로 전송되나요?', '아니요. 디코딩은 브라우저 안에서만 이뤄집니다.'],
      ['운영 토큰을 넣어도 되나요?', '처리는 로컬이지만, 운영 관리자 토큰은 공유 채팅이나 화면 공유에서 노출되지 않도록 주의하세요.'],
    ],
  },
  'qr-code-generator': {
    title: 'QR 코드 생성기 | URL·텍스트·Wi-Fi를 PNG/SVG로 - HandyTools',
    description:
      'URL, 텍스트, Wi-Fi 정보를 QR 코드로 만들고 PNG 또는 SVG로 내려받습니다. 회원가입 없이 무료로 쓰며 입력한 내용은 브라우저 밖으로 나가지 않습니다.',
    answer: 'URL이나 텍스트를 입력하면 QR 코드를 만들어 PNG 또는 SVG로 내려받을 수 있습니다.',
    faq: [
      ['QR 코드는 어떤 정보를 담을 수 있나요?', '웹 주소, 일반 텍스트, Wi-Fi 접속 정보 등을 담을 수 있습니다.'],
      ['인쇄 전에 무엇을 확인해야 하나요?', '실제 스마트폰으로 스캔해 보고, 추적 파라미터가 긴 주소라면 짧은 URL을 쓰면 코드가 덜 복잡해집니다.'],
      ['어떤 형식으로 내려받나요?', 'PNG와 SVG를 지원합니다.'],
      ['입력한 내용이 서버에 저장되나요?', '아니요. QR 코드는 브라우저 안에서 만들어집니다.'],
    ],
  },
  'password-generator': {
    title: '비밀번호 생성기 | 길이·문자 종류 선택 - HandyTools',
    description:
      '암호학적으로 안전한 난수로 무작위 비밀번호를 만듭니다. 길이와 문자 종류를 직접 고르고, 생성은 브라우저에서만 이뤄지며 만든 값은 서버로 전송되지 않습니다.',
    answer: '길이와 문자 종류를 고르면 브라우저에서 안전한 난수로 무작위 비밀번호를 만들어 줍니다.',
    faq: [
      ['생성된 비밀번호는 서버에 저장되나요?', '아니요. 생성은 브라우저 안에서만 이뤄지고 서버로 전송되지 않습니다.'],
      ['비밀번호는 몇 자가 좋은가요?', '서비스가 허용하는 한 길수록 안전합니다. 사이트 정책에 맞는 길이를 고르고 기호는 해당 서비스가 받아줄 때만 포함하세요.'],
      ['만든 비밀번호는 어디에 보관하나요?', '메모나 채팅이 아니라 비밀번호 관리자에 바로 저장하세요.'],
      ['같은 비밀번호를 여러 서비스에 써도 되나요?', '아니요. 계정마다 새로 생성해 재사용을 피하세요.'],
    ],
  },
  'uuid-generator': {
    title: 'UUID 생성기 | v4·v7 고유 식별자 복사 - HandyTools',
    description:
      '테스트 데이터, DB 시드, 로그 상관 ID에 쓰는 UUID v4(랜덤)와 v7(시간순 정렬)을 바로 생성하고 복사합니다. 브라우저에서 생성되며 회원가입이 필요 없습니다.',
    answer: 'UUID는 서로 겹치지 않는 고유 식별자이며, 이 도구는 브라우저에서 바로 생성해 복사할 수 있게 해 줍니다.',
    faq: [
      ['UUID는 어디에 쓰나요?', '테스트 레코드, 로그 추적용 ID, DB 시드 데이터처럼 서로 구분되는 식별자가 필요한 곳에 씁니다.'],
      ['UUID를 비밀 토큰으로 써도 되나요?', '아니요. UUID는 식별용 라벨이며 인증 토큰을 대신하지 않습니다.'],
      ['코드에 붙여넣을 때 주의할 점은 무엇인가요?', '시스템이 기대하는 대소문자와 하이픈 형식을 그대로 유지하세요.'],
      ['생성된 값이 서버로 전송되나요?', '아니요. 생성은 브라우저 안에서 이뤄집니다.'],
    ],
  },
  'hash-generator': {
    title: '해시 생성기 | SHA-256·SHA-512·MD5 체크섬 계산 - HandyTools',
    description:
      '텍스트의 MD5, SHA-1, SHA-256, SHA-384, SHA-512 해시를 브라우저에서 계산해 무결성 확인에 씁니다. 공백과 줄바꿈까지 반영되며 입력은 서버로 전송되지 않습니다.',
    answer: '텍스트를 입력하면 MD5와 SHA-1·256·384·512 해시를 브라우저에서 계산해 보여 주며, 글자 하나만 달라도 결과가 완전히 달라집니다.',
    faq: [
      ['해시는 암호화인가요?', '아니요. 해시는 되돌릴 수 없는 지문이며 원문을 복구할 수 없습니다.'],
      ['왜 같은 문장인데 해시가 다른가요?', '공백, 줄바꿈 같은 보이지 않는 문자까지 해시에 반영되기 때문입니다.'],
      ['무엇과 비교하나요?', '빌드 로그, 배포 페이지, API 응답에 적힌 값과 비교해 무결성을 확인합니다.'],
      ['입력한 텍스트가 서버로 전송되나요?', '아니요. 계산은 브라우저 안에서 이뤄집니다.'],
    ],
  },
  'color-converter': {
    title: '색상 변환기 | HEX·RGB·HSL 상호 변환 - HandyTools',
    description:
      'HEX, RGB, HSL 색상값을 서로 변환하고 미리 봅니다. CSS 토큰과 디자인 검수에 쓰며 처리는 브라우저에서만 이뤄지고 회원가입이 필요 없습니다.',
    answer: 'HEX, RGB, HSL 중 하나를 입력하면 나머지 형식으로 변환하고 색을 미리 볼 수 있습니다.',
    faq: [
      ['HEX와 RGB는 어떻게 다른가요?', '둘 다 같은 색을 나타내는 표기입니다. HEX는 16진수 문자열, RGB는 빨강·초록·파랑 세 값으로 표현합니다.'],
      ['HSL은 언제 쓰나요?', '같은 색상(hue)을 유지하면서 밝기나 채도만 바꾼 변형을 만들 때 편합니다.'],
      ['UI에 쓰기 전에 무엇을 확인하나요?', '실제 글자와 배경 조합에서 읽기 쉬운지 확인하고, 색만으로 상태를 전달하지 않도록 하세요.'],
      ['입력한 값이 서버로 전송되나요?', '아니요. 변환은 브라우저 안에서 이뤄집니다.'],
    ],
  },
};

export const HOME_SEO = {
  title: 'HandyTools | JSON·JWT·QR·비밀번호 무료 온라인 도구 8종',
  description:
    'JSON 포매터, JWT 디코더, Base64, QR 코드, 비밀번호, UUID, SHA-256 해시, 색상 변환 8가지 개발·생산성 도구를 회원가입 없이 무료로 쓰세요. 브라우저에서만 처리됩니다.',
};

// English copies of TOOL_SEO / HOME_SEO. Same facts, same number of questions.
export const TOOL_SEO_EN: Record<string, ToolSeo> = {
  'json-formatter': {
    title: 'JSON Formatter and Validator | Paste and Clean Up - HandyTools',
    description:
      'Validate JSON syntax and pretty-print it with indentation. Paste an API response, config file or webhook payload; it is processed in your browser and never uploaded.',
    answer: 'Paste JSON to check it for syntax errors and turn it into a readable layout. Everything happens inside your browser.',
    faq: [
      ['What does a JSON formatter do?', 'It checks that the JSON you paste is valid and rewrites it with indentation so it is easy to read.'],
      ['What should I check first when JSON fails to parse?', 'Look for missing quotes, a trailing comma, or HTML entities that were copied in with the text.'],
      ['Is my JSON sent to a server?', 'No. The tool runs only in your browser and does not send what you type anywhere.'],
      ['Can I paste sensitive data?', 'Processing is local, but remove tokens and passwords before you share the formatted result in a screenshot or chat.'],
    ],
  },
  'base64-encoder-decoder': {
    title: 'Base64 Encoder and Decoder | Convert Text Online - HandyTools',
    description:
      'Encode text as Base64 or decode a Base64 string back to text. Handy for test data, JWT segments and data URIs, and processed entirely in your browser.',
    answer: 'Turn text into Base64, or a Base64 string back into readable text. The conversion runs only in your browser.',
    faq: [
      ['Is Base64 encoding encryption?', 'No. Base64 only represents data as characters. Anyone can reverse it, so it provides no security.'],
      ['When do I encode and when do I decode?', 'Encode when you need a Base64 string from plain text. Decode when you received a Base64 value and want to read it.'],
      ['Can I convert large files?', 'The tool suits short text and developer snippets. For binary files, first confirm that the source program produced correct Base64.'],
      ['Is my input sent to a server?', 'No. Every conversion runs in your browser.'],
    ],
  },
  'jwt-decoder': {
    title: 'JWT Decoder | Read Token Header and Payload - HandyTools',
    description:
      'Read the header and payload claims of a JWT (exp, iat, aud, iss) in your browser. It does not verify signatures, and your token is never sent to a server.',
    answer: 'Paste a JWT to read its header and payload claims. The decoder does not verify the signature.',
    faq: [
      ['What does the JWT decoder show?', 'It unpacks the header and payload so you can read claims such as exp (expiry), iat (issued at), aud (audience) and iss (issuer).'],
      ['If a token decodes, is it valid?', 'No. Decoding only reads the content. Your backend has to verify the signature.'],
      ['Is my token sent to a server?', 'No. Decoding happens only in your browser.'],
      ['Can I paste a production token?', 'Processing is local, but take care not to expose production admin tokens in a shared chat or screen share.'],
    ],
  },
  'qr-code-generator': {
    title: 'QR Code Generator | URL, Text, Wi-Fi to PNG/SVG - HandyTools',
    description:
      'Create a QR code from a URL, text or Wi-Fi details and download it as PNG or SVG. Free, with no account, and what you enter never leaves your browser.',
    answer: 'Enter a URL or text to create a QR code and download it as PNG or SVG.',
    faq: [
      ['What can a QR code hold?', 'Web addresses, plain text, Wi-Fi login details and similar short information.'],
      ['What should I check before printing?', 'Scan it with a real phone. If the address carries long tracking parameters, a shorter URL makes the code less dense.'],
      ['Which formats can I download?', 'PNG and SVG.'],
      ['Is my input stored on a server?', 'No. The QR code is created inside your browser.'],
    ],
  },
  'password-generator': {
    title: 'Password Generator | Pick Length and Characters - HandyTools',
    description:
      'Create random passwords from a cryptographically secure source. Choose the length and character types; passwords are made in your browser and never sent anywhere.',
    answer: 'Choose a length and character types, and your browser creates a random password from a secure source.',
    faq: [
      ['Are generated passwords stored on a server?', 'No. They are created in your browser and are not sent to a server.'],
      ['How long should a password be?', 'As long as the service allows. Choose a length that fits the site policy, and include symbols only if the service accepts them.'],
      ['Where should I keep the password?', 'Save it straight to a password manager, not in a note or chat.'],
      ['Can I use one password for several services?', 'No. Generate a new one for each account.'],
    ],
  },
  'uuid-generator': {
    title: 'UUID Generator | Create and Copy v4 and v7 IDs - HandyTools',
    description:
      'Create UUID v4 (random) and v7 (time-ordered) values for test data, database seeds and log correlation IDs. Generated in your browser, with no account needed.',
    answer: 'A UUID is an identifier that does not collide with others. This tool creates UUIDs in your browser, ready to copy.',
    faq: [
      ['What are UUIDs used for?', 'Anywhere you need distinct identifiers, such as test records, log tracing IDs and database seed data.'],
      ['Can I use a UUID as a secret token?', 'No. A UUID is a label for identification and does not replace an authentication token.'],
      ['What should I watch for when pasting into code?', 'Keep the letter case and hyphen format that your system expects.'],
      ['Are generated values sent to a server?', 'No. They are created in your browser.'],
    ],
  },
  'hash-generator': {
    title: 'Hash Generator | SHA-256, SHA-512, MD5 Checksums - HandyTools',
    description:
      'Calculate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text to check integrity. Spaces and line breaks count, and your input is never sent to a server.',
    answer: 'Enter text to calculate its MD5 and SHA-1, 256, 384 and 512 hashes in your browser. Changing a single character changes the whole result.',
    faq: [
      ['Is hashing encryption?', 'No. A hash is a one-way fingerprint, and the original text cannot be recovered from it.'],
      ['Why does the same sentence give a different hash?', 'Invisible characters such as spaces and line breaks are part of the input too.'],
      ['What do I compare the hash with?', 'The value in a build log, a download page or an API response, to confirm nothing changed.'],
      ['Is my text sent to a server?', 'No. The calculation runs in your browser.'],
    ],
  },
  'color-converter': {
    title: 'Color Converter | HEX, RGB and HSL Both Ways - HandyTools',
    description:
      'Convert color values between HEX, RGB and HSL with a live preview. Useful for CSS tokens and design checks. It runs in your browser and needs no account.',
    answer: 'Enter a HEX, RGB or HSL value to convert it to the other formats and preview the color.',
    faq: [
      ['What is the difference between HEX and RGB?', 'They are two notations for the same color. HEX is a hexadecimal string; RGB gives separate red, green and blue values.'],
      ['When is HSL useful?', 'When you want lighter, darker or less saturated variants while keeping the same hue.'],
      ['What should I check before using a color in a UI?', 'Check that text stays readable on the real background, and do not rely on color alone to show a status.'],
      ['Is my input sent to a server?', 'No. The conversion runs in your browser.'],
    ],
  },
};

export const HOME_SEO_EN = {
  title: 'HandyTools | 8 Free Online Tools: JSON, JWT, QR, Passwords',
  description:
    'Free JSON formatter, JWT decoder, Base64, QR code, password, UUID, SHA-256 hash and color tools. No account needed, and everything runs in your browser.',
};

// Titles for /<locale>/tools. Without these the list page repeated the home title and pointed its canonical at the home page.
export const TOOLS_SEO = {
  ko: { title: '무료 온라인 도구 목록 8종 | JSON·Base64·JWT·QR·해시', description: '설치와 회원가입 없이 쓰는 개발자 도구 8종 목록입니다. JSON 정리, Base64 변환, JWT 확인, QR 코드, 비밀번호, UUID, 해시, 색상 변환 중 필요한 도구를 고르세요.' },
  en: { title: 'All Free Online Developer Tools: JSON, Base64, JWT, QR', description: 'Browse all 8 HandyTools utilities by category: format JSON, convert Base64, read a JWT, make QR codes, passwords and UUIDs, hash text and convert colors.' },
};
export const toolsSeo = (locale: string) => (locale === 'en' ? TOOLS_SEO.en : TOOLS_SEO.ko);

export const toolSeo = (locale: string, tool: string): ToolSeo | undefined => (locale === 'en' ? TOOL_SEO_EN : TOOL_SEO)[tool];
export const homeSeo = (locale: string) => (locale === 'en' ? HOME_SEO_EN : HOME_SEO);

export function jsonLdScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}
