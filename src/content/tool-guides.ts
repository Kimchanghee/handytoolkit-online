// Visible guide content for every tool page (how-to, worked examples, limits, extra FAQ).
// Every statement describes what src/tools/* really does; the examples are reproducible in the tool itself.
// `faq` is appended to the FAQ in src/lib/seo.ts, and the page builds both the visible list and the JSON-LD from that one array.
export interface ToolExample { title: string; input: string; output: string; note: string }
export interface ToolGuide { intro: string; steps: string[]; examples: ToolExample[]; limits: string[]; faq: [string, string][] }

/** Related tools (closest task first) and blog posts on the same subject. */
export const TOOL_LINKS: Record<string, { tools: string[]; posts: string[] }> = {
  'json-formatter': { tools: ['jwt-decoder', 'base64-encoder-decoder', 'hash-generator'], posts: ['json-formatter-tutorial'] },
  'base64-encoder-decoder': { tools: ['jwt-decoder', 'json-formatter', 'hash-generator'], posts: ['base64-encoding-explained', 'jwt-decoder-guide'] },
  'jwt-decoder': { tools: ['base64-encoder-decoder', 'json-formatter', 'hash-generator'], posts: ['jwt-decoder-guide', 'base64-encoding-explained'] },
  'qr-code-generator': { tools: ['color-converter', 'password-generator', 'uuid-generator'], posts: ['strong-password-tips'] },
  'password-generator': { tools: ['hash-generator', 'uuid-generator', 'qr-code-generator'], posts: ['strong-password-tips'] },
  'uuid-generator': { tools: ['hash-generator', 'json-formatter', 'password-generator'], posts: ['uuid-vs-nanoid-comparison'] },
  'hash-generator': { tools: ['base64-encoder-decoder', 'password-generator', 'uuid-generator'], posts: ['strong-password-tips', 'base64-encoding-explained'] },
  'color-converter': { tools: ['qr-code-generator', 'json-formatter'], posts: [] },
};

const KO: Record<string, ToolGuide> = {
  'json-formatter': {
    intro: 'API 응답이나 로그에서 복사한 JSON은 한 줄로 붙어 있어 구조를 알아보기 어렵습니다. 이 JSON 포맷터는 붙여넣는 즉시 문법을 검사하고, 들여쓰기한 결과와 한 줄로 압축한 결과를 함께 보여 줍니다. 설정 파일을 고치거나 웹훅 내용을 확인하거나 문서에 넣을 예시를 다듬을 때 쓰기 좋습니다.',
    steps: [
      '왼쪽 입력창에 JSON을 붙여넣습니다. 버튼을 누르지 않아도 바로 검사가 시작됩니다.',
      'Indent에서 들여쓰기를 2칸이나 4칸으로 고릅니다. Minify를 고르면 공백을 모두 뺀 한 줄로 바뀝니다.',
      '빨간 오류가 나오면 메시지에 적힌 위치의 바로 앞 글자부터 살펴봅니다. 실제 원인은 표시된 위치보다 조금 앞에 있는 경우가 많습니다.',
      '결과가 초록색으로 바뀌면 복사 버튼을 눌러 코드나 문서에 붙여넣습니다.',
    ],
    examples: [
      { title: '한 줄짜리 API 응답 정리하기', input: '{"id":7,"tags":["new","sale"],"stock":null}', output: '{\n  "id": 7,\n  "tags": [\n    "new",\n    "sale"\n  ],\n  "stock": null\n}', note: '값은 그대로 두고 줄바꿈과 공백만 추가합니다. 배열 안에 항목이 몇 개인지, 비어 있는 값이 무엇인지 한눈에 보입니다.' },
      { title: '마지막 쉼표 때문에 나는 오류 고치기', input: '{"name":"Kim","age":30,}', output: '{"name":"Kim","age":30}', note: '위 입력은 오류로 표시됩니다. 자바스크립트 코드에서는 마지막 쉼표가 허용되지만 JSON 표준에서는 허용되지 않습니다. 쉼표 하나만 지우면 바로 통과합니다.' },
    ],
    limits: [
      '주석이 들어간 JSONC, 작은따옴표를 쓰는 JSON5, 한 줄에 객체가 하나씩 있는 JSONL은 표준 JSON이 아니라서 오류로 표시됩니다.',
      '브라우저의 숫자 처리 방식 때문에 9007199254740991보다 큰 정수는 끝자리가 바뀔 수 있습니다. 긴 주문번호나 ID는 따옴표로 감싼 문자열인지 확인하세요.',
      '같은 이름의 키가 두 번 나오면 뒤에 나온 값만 남습니다. 오류로 알려 주지 않으므로 직접 확인해야 합니다.',
      '문법만 검사합니다. 필수 항목이 빠졌는지, 값의 형식이 맞는지는 JSON 스키마 같은 별도 검증이 필요합니다.',
      '글자를 고칠 때마다 전체를 다시 검사합니다. 수 MB가 넘는 파일은 화면이 잠시 멈출 수 있으니 필요한 부분만 잘라 넣으세요.',
    ],
    faq: [
      ['JSON을 한 줄로 압축할 수도 있나요?', '네. Indent에서 Minify를 고르거나, 결과 아래에 따로 표시되는 압축 결과를 복사하면 됩니다. 공백만 없어지고 데이터는 같습니다.'],
      ['정리한 뒤 키 순서가 바뀌는 이유는 무엇인가요?', '일반적인 문자열 키는 입력한 순서를 유지합니다. 다만 "1", "2"처럼 정수 모양인 키는 브라우저가 작은 수부터 앞쪽에 배치합니다. JSON 객체에서 순서는 의미가 없으므로 데이터 자체는 같습니다.'],
    ],
  },
  'base64-encoder-decoder': {
    intro: 'Base64는 어떤 데이터든 영문자, 숫자, 몇 가지 기호만으로 표현하는 방식입니다. 텍스트만 다룰 수 있는 JSON, 이메일, HTTP 헤더에 값을 실어 보낼 때 자주 쓰입니다. 이 도구는 한글과 이모지를 포함한 텍스트를 UTF-8 기준으로 인코딩하고, 받은 Base64 문자열을 다시 읽을 수 있는 글로 되돌립니다.',
    steps: [
      '텍스트를 Base64로 바꾸려면 encode, Base64를 텍스트로 되돌리려면 decode를 고릅니다.',
      '입력창에 값을 넣으면 결과와 글자 수, 바이트 수가 바로 표시됩니다.',
      'URL이나 파일 이름에 넣을 값이라면 URL-safe를 켭니다. +는 -로, /는 _로 바뀌고 끝의 =가 빠집니다.',
      '결과를 복사하거나, Use output as input을 누른 뒤 모드를 바꿔 원래 값으로 돌아오는지 확인합니다.',
    ],
    examples: [
      { title: '한글 텍스트 인코딩', input: '안녕하세요', output: '7JWI64WV7ZWY7IS47JqU', note: '한글 한 글자는 UTF-8에서 3바이트입니다. 다섯 글자가 15바이트가 되고, 3바이트마다 문자 4개로 바뀌어 결과는 20자입니다.' },
      { title: '표준 방식과 URL-safe 방식의 차이', input: 'subject?>>', output: '표준      c3ViamVjdD8+Pg==\nURL-safe  c3ViamVjdD8-Pg', note: '두 결과는 같은 데이터입니다. 표준 결과의 +는 주소창에서 공백으로 해석될 수 있어서 URL에는 아래쪽 형식을 씁니다.' },
    ],
    limits: [
      'Base64는 암호화가 아닙니다. 비밀번호나 API 키를 인코딩해 두어도 누구나 이 도구 같은 디코더로 바로 읽을 수 있습니다.',
      '텍스트 전용입니다. 이미지나 PDF에서 나온 Base64를 디코딩하면 UTF-8 글자로 읽을 수 없어 오류가 나옵니다.',
      '-나 _가 들어 있는 값은 URL-safe를 켜야 디코딩됩니다. 켜지 않으면 잘못된 문자라는 오류가 표시됩니다.',
      '결과는 원본보다 약 33% 커집니다. 큰 이미지를 HTML이나 CSS에 직접 넣으면 페이지가 느려질 수 있습니다.',
    ],
    faq: [
      ['Base64 끝에 붙는 = 기호는 무엇인가요?', '길이를 맞추기 위한 채움 문자입니다. 원본 바이트 수가 3의 배수가 아니면 표준 방식에서 =가 한 개나 두 개 붙습니다. URL-safe 방식에서는 흔히 생략합니다.'],
      ['디코딩하면 오류가 나는데 왜 그런가요?', '복사하다가 일부가 잘렸거나, URL-safe 값인데 옵션을 켜지 않았거나, 원본이 텍스트가 아닌 파일일 때 오류가 납니다. data:image/png;base64, 같은 앞부분이 붙어 있다면 지우고 다시 시도하세요.'],
    ],
  },
  'jwt-decoder': {
    intro: 'JWT(JSON Web Token)는 로그인 상태나 권한 정보를 담아 주고받는 토큰입니다. 점으로 나뉜 헤더, 페이로드, 서명 세 부분으로 되어 있고, 앞의 두 부분은 Base64URL로 인코딩한 JSON이라 키가 없어도 읽을 수 있습니다. 로그인이 갑자기 풀리거나 401 오류가 날 때 토큰 안의 만료 시각과 대상부터 확인해 보세요.',
    steps: [
      '개발자 도구나 서버 로그에서 토큰을 복사해 입력창에 붙여넣습니다. 앞에 붙은 Bearer와 공백은 지웁니다.',
      'Header에서 alg를 봅니다. HS256이면 공유 비밀 키, RS256이면 공개 키로 검증하는 토큰입니다.',
      'Payload에서 iss, aud, sub와 권한 관련 항목이 테스트 중인 환경과 맞는지 비교합니다.',
      'exp가 있으면 만료 여부와 남은 시간이 따로 표시됩니다. iat, exp, nbf는 내 컴퓨터의 시간대로 바꿔 보여 줍니다.',
    ],
    examples: [
      { title: '페이로드 읽기', input: 'eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ', output: '{\n  "sub": "1234567890",\n  "name": "John Doe",\n  "iat": 1516239022\n}', note: 'Load sample을 누르면 나오는 예시 토큰의 가운데 부분입니다. iat 1516239022는 한국 시간으로 2018년 1월 18일 오전 10시 30분 22초입니다.' },
      { title: '만료 시각 계산하기', input: '"iat": 1767225600, "exp": 1767229200', output: '1767229200 - 1767225600 = 3600초 (1시간)', note: 'exp와 iat의 차이가 토큰의 수명입니다. 숫자는 밀리초가 아니라 초 단위입니다. 밀리초로 잘못 넣으면 만료일이 수만 년 뒤로 표시됩니다.' },
    ],
    limits: [
      '서명을 검증하지 않습니다. 화면에 내용이 보인다고 해서 위조되지 않은 토큰이라는 뜻은 아닙니다.',
      '만료 표시는 내 컴퓨터의 시계를 기준으로 합니다. 시계가 틀리면 서버의 판단과 다를 수 있습니다.',
      '세 부분으로 된 서명 토큰만 읽습니다. 다섯 부분으로 된 암호화 토큰(JWE)과 서명이 비어 있는 토큰은 오류로 표시됩니다.',
      '유효한 토큰은 비밀번호와 같습니다. 만료되지 않은 운영 토큰은 채팅, 이슈, 화면 캡처에 남기지 마세요.',
    ],
    faq: [
      ['JWT 안의 내용은 암호화되어 있나요?', '일반적인 서명 토큰은 암호화되어 있지 않습니다. Base64URL로 인코딩만 되어 있어 토큰을 가진 사람은 누구나 읽을 수 있으므로, 페이로드에 비밀번호나 주민등록번호 같은 정보를 넣으면 안 됩니다.'],
      ['만료되지 않았는데 401 오류가 나는 이유는 무엇인가요?', '서명 키가 바뀌었거나, aud나 iss가 서버 설정과 다르거나, 다른 환경에서 발급한 토큰일 수 있습니다. 서버가 토큰을 폐기 목록으로 막은 경우도 있으니 서버 로그를 함께 확인하세요.'],
    ],
  },
  'qr-code-generator': {
    intro: '메뉴판, 포스터, 명함, 제품 라벨에 넣을 QR 코드를 만드는 도구입니다. 웹 주소, 일반 텍스트, Wi-Fi, 이메일, 전화번호 가운데 하나를 고르면 미리보기가 바로 바뀝니다. 내용이 코드 안에 직접 들어가는 정적 QR이라 만료되지 않고, 이 사이트를 거치지 않고 열립니다.',
    steps: [
      'url, text, wifi, email, tel 중에서 용도를 고르고 내용을 입력합니다. 주소는 https://까지 모두 적습니다.',
      '크기(100~800px)와 여백, 전경색과 배경색을 조절합니다. 어두운 코드에 밝은 배경이 가장 잘 읽힙니다.',
      '화면에 나온 코드를 휴대전화 카메라로 찍어 원하는 주소가 열리는지 확인합니다.',
      '웹이나 문서에 넣을 때는 PNG, 인쇄하거나 크게 늘릴 때는 선이 깨지지 않는 SVG로 내려받습니다.',
    ],
    examples: [
      { title: '웹 주소 QR 코드', input: 'https://handytoolkit.online', output: '29 × 29칸 QR 코드', note: '27자 정도의 짧은 주소는 칸이 적어 작은 라벨에서도 잘 읽힙니다. 추적용 매개변수를 길게 붙이면 칸이 늘어나 더 촘촘해집니다.' },
      { title: '손님용 Wi-Fi QR 코드', input: '이름: Cafe-Guest / 비밀번호: latte2026 / 방식: WPA', output: 'WIFI:T:WPA;S:Cafe-Guest;P:latte2026;;', note: '실제로 코드에 들어가는 문자열입니다. 카메라로 찍으면 비밀번호를 입력하지 않고 연결할 수 있습니다. 코드를 본 사람은 비밀번호도 알 수 있으니 손님용 네트워크에만 쓰세요.' },
    ],
    limits: [
      '만든 뒤에는 연결 주소를 바꿀 수 없고 스캔 횟수도 알 수 없습니다. 주소가 바뀔 수 있다면 직접 관리하는 짧은 주소를 넣으세요.',
      'Wi-Fi 이름이나 비밀번호에 세미콜론(;), 쉼표(,), 콜론(:), 역슬래시(\\), 큰따옴표(")가 있으면 연결되지 않을 수 있습니다. 이 도구는 해당 문자를 따로 변환하지 않습니다.',
      '오류 정정 수준은 M(약 15% 복구)으로 고정되어 있습니다. 가운데에 로고를 크게 덮으면 읽히지 않을 수 있습니다.',
      '담을 수 있는 양에는 한계가 있습니다. 긴 글을 넣어 미리보기가 바뀌지 않으면 내용을 줄이거나 웹 주소로 대신하세요.',
    ],
    faq: [
      ['만든 QR 코드에 유효 기간이 있나요?', '없습니다. 내용이 이미지 안에 그대로 들어 있는 정적 QR 코드라서 계속 쓸 수 있습니다. 다만 연결된 웹 페이지가 사라지면 코드를 찍어도 열리지 않습니다.'],
      ['인쇄할 때 크기는 얼마가 좋은가요?', '읽는 거리의 10분의 1 정도를 기준으로 잡으면 무난합니다. 예를 들어 1m 떨어져서 찍는 포스터라면 한 변을 10cm 정도로 하세요. 여백을 0으로 줄이면 인식률이 떨어지므로 코드 둘레는 비워 두는 것이 좋습니다.'],
    ],
  },
  'password-generator': {
    intro: '사람이 떠올린 비밀번호에는 이름, 연도, 키보드 배열 같은 규칙이 섞이기 쉽습니다. 이 생성기는 브라우저가 제공하는 암호학적 난수(crypto.getRandomValues)로 글자를 하나씩 뽑아 그런 규칙이 없는 비밀번호를 만듭니다. 새 계정을 만들거나 유출된 비밀번호를 바꾸거나 테스트 계정이 필요할 때 쓰세요.',
    steps: [
      '길이를 8자에서 64자 사이로 정합니다. 처음에는 20자로 맞춰져 있습니다.',
      '대문자, 소문자, 숫자, 기호 중에서 가입할 사이트가 허용하는 종류를 켭니다.',
      '손으로 옮겨 적어야 한다면 Exclude 0Oo1lI를 켜서 헷갈리는 글자를 뺍니다.',
      '한 번에 만들 개수(1~50개)를 고르고, 마음에 드는 것을 복사해 비밀번호 관리자에 바로 저장합니다.',
    ],
    examples: [
      { title: '기본 설정(20자, 모든 문자 종류)', input: '길이 20 / 문자 85종', output: '엔트로피 128비트 · Excellent', note: '엔트로피는 추측해야 하는 경우의 수를 비트로 나타낸 값입니다. 1비트가 늘 때마다 경우의 수가 두 배가 됩니다.' },
      { title: '짧고 복잡한 것과 길고 단순한 것 비교', input: 'A) 8자, 모든 문자 종류\nB) 12자, 소문자만', output: 'A) 51비트\nB) 56비트', note: '소문자만 쓴 12자가 기호까지 섞은 8자보다 추측하기 어렵습니다. 문자 종류를 늘리는 것보다 길이를 늘리는 편이 효과가 큽니다.' },
    ],
    limits: [
      '글자를 완전히 무작위로 뽑기 때문에 켜 둔 종류가 결과에 꼭 하나씩 들어간다는 보장은 없습니다. 사이트가 숫자 포함을 요구하는데 빠졌다면 다시 생성하세요.',
      '만든 비밀번호는 저장되지 않습니다. 페이지를 닫거나 설정을 바꾸면 되찾을 수 없습니다.',
      '강한 비밀번호도 가짜 로그인 페이지에 직접 입력하면 소용이 없습니다. 중요한 계정에는 2단계 인증을 함께 켜세요.',
      '복사한 값은 클립보드에 남습니다. 공용 컴퓨터에서는 저장한 뒤 다른 글자를 복사해 덮어쓰세요.',
      '여러 단어를 이어 붙이는 문장형 비밀번호는 만들지 않습니다. 외워서 직접 입력해야 하는 비밀번호라면 서로 관련 없는 단어 네다섯 개를 조합하는 방법도 있습니다.',
    ],
    faq: [
      ['온라인 비밀번호 생성기를 써도 안전한가요?', '이 도구는 비밀번호를 내 브라우저에서 만들고 어디로도 보내지 않습니다. 그래도 걱정된다면 페이지를 연 뒤 인터넷 연결을 끊고 만들어 보세요. 연결이 없어도 똑같이 동작합니다.'],
      ['엔트로피는 몇 비트면 충분한가요?', '이 도구는 60비트부터 Strong, 80비트부터 Excellent로 표시합니다. 일반 계정에는 80비트 이상을 권하며, 모든 문자 종류를 쓰면 13자부터 이 기준을 넘습니다.'],
    ],
  },
  'uuid-generator': {
    intro: 'UUID는 128비트 값을 32자리 16진수와 하이픈으로 적은 고유 식별자입니다. 번호를 나눠 주는 서버가 없어도 각자 만들 수 있고, 겹칠 가능성은 무시해도 될 만큼 낮습니다. 이 생성기는 무작위 방식인 v4, 생성 시각순으로 정렬되는 v7, 모든 자리가 0인 nil을 지원합니다.',
    steps: [
      '용도에 맞는 버전을 고릅니다. 특별한 이유가 없으면 v4, 데이터베이스 기본 키라면 v7이 알맞습니다.',
      '개수를 1개에서 100개까지 정합니다.',
      '받는 시스템에 맞춰 대문자(UPPERCASE)와 하이픈(Hyphens) 표시 여부를 정합니다.',
      'Generate를 누른 뒤 하나씩 복사하거나, 전체 복사로 줄마다 하나씩 담긴 목록을 가져갑니다.',
    ],
    examples: [
      { title: 'v7에서 생성 시각 읽기', input: '017f22e2-79b0-7cc3-98c4-dc0c0c07398f', output: '017f22e279b0(16진수) = 1645557742000(밀리초)\n2022-02-22 19:22:22 UTC', note: '표준 문서 RFC 9562에 나오는 예시입니다. 앞 12자리가 생성 시각이라 문자열로 정렬해도 만든 순서가 됩니다. 셋째 묶음의 첫 글자 7이 버전을 뜻합니다.' },
      { title: '하이픈을 뺀 표기', input: '017f22e2-79b0-7cc3-98c4-dc0c0c07398f', output: '017f22e279b07cc398c4dc0c0c07398f', note: '36자가 32자로 줄지만 같은 값입니다. 시스템마다 표기가 다르면 문자열 비교에서 다른 값으로 처리되므로 한 가지로 통일하세요.' },
    ],
    limits: [
      'v7에는 생성 시각이 그대로 드러납니다. 가입 시점이나 주문 시점을 숨겨야 하는 공개 ID에는 v4를 쓰세요.',
      '비밀번호 재설정 링크나 세션 키 대신 쓰지 마세요. 그런 용도에는 만료와 폐기를 함께 관리하는 전용 토큰이 필요합니다.',
      '한 번에 만든 v7 값들은 같은 밀리초에 생성될 수 있습니다. 이때 그 안의 순서까지 보장하지는 않습니다.',
      'nil은 "값이 없음"을 나타내는 특수한 값입니다. 실제 데이터의 식별자로 쓰면 서로 겹칩니다.',
      'v7은 내 컴퓨터의 시계로 시각을 넣습니다. 여러 기기에서 만든 값을 함께 쓴다면 시계 차이만큼 순서가 어긋날 수 있으므로, 정확한 생성 시각은 별도 항목에 저장하세요.',
    ],
    faq: [
      ['UUID v4와 v7 중 무엇을 써야 하나요?', '데이터베이스 기본 키처럼 계속 쌓이는 데이터에는 v7이 유리합니다. 새 값이 인덱스의 뒤쪽에 모여 삽입이 효율적입니다. 생성 시각이 드러나면 안 되거나 단순한 테스트 값이라면 v4를 고르세요.'],
      ['UUID가 서로 겹칠 수도 있나요?', '이론상 가능하지만 현실에서는 걱정하지 않아도 됩니다. v4는 122비트가 무작위라서 10억 개를 만들어도 중복이 생길 확률이 1000경분의 1 수준입니다. 그래도 데이터베이스에는 고유 제약 조건을 걸어 두는 것이 좋습니다.'],
    ],
  },
  'hash-generator': {
    intro: '해시는 길이가 다른 데이터를 고정된 길이의 값으로 요약한 것입니다. 입력이 같으면 결과도 항상 같으므로 두 텍스트가 정말 같은지 확인할 때 씁니다. 이 해시 생성기는 입력하는 동안 MD5, SHA-1, SHA-256, SHA-384, SHA-512 다섯 가지 값을 한꺼번에 계산합니다.',
    steps: [
      '확인할 텍스트를 입력창에 그대로 붙여넣습니다. 앞뒤 공백과 줄바꿈도 결과에 영향을 줍니다.',
      '비교할 값이 어떤 알고리즘인지 확인합니다. 모르면 길이로 구분합니다. 32자는 MD5, 40자는 SHA-1, 64자는 보통 SHA-256입니다.',
      '해당 줄의 복사 버튼을 눌러 값을 가져옵니다.',
      '배포 문서나 로그에 적힌 값과 비교합니다. 이 도구는 소문자로 표시하며, 대문자와 소문자 차이는 같은 값으로 봐도 됩니다.',
    ],
    examples: [
      { title: '"hello"의 SHA-256', input: 'hello', output: '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824', note: '어느 프로그램에서 계산해도 같은 값이 나옵니다. 자신이 만든 코드가 맞는지 점검하는 기준값으로 쓸 수 있습니다.' },
      { title: '첫 글자만 대문자로 바꾼 경우', input: 'Hello', output: '185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969', note: '한 글자만 달라도 비슷한 부분이 전혀 남지 않습니다. 결과가 얼마나 닮았는지로 원문의 차이를 짐작할 수 없습니다.' },
    ],
    limits: [
      '해시에서 원문을 되돌리는 기능은 없습니다. 다만 짧거나 흔한 문장은 미리 계산해 둔 표로 찾아낼 수 있으니 비밀로 여기지 마세요.',
      'MD5와 SHA-1은 같은 값을 갖는 서로 다른 입력을 일부러 만들 수 있습니다. 보안 목적에는 SHA-256 이상을 쓰고, 두 가지는 옛 시스템과 비교할 때만 쓰세요.',
      '비밀번호를 저장할 때는 일반 해시가 아니라 솔트와 반복 계산이 들어간 Argon2나 bcrypt를 써야 합니다.',
      '텍스트만 계산합니다. 파일은 올릴 수 없으므로 터미널의 shasum -a 256 파일이름 같은 명령을 쓰세요.',
    ],
    faq: [
      ['터미널에서 계산한 값과 다르게 나오는 이유는 무엇인가요?', '줄바꿈이 섞인 경우가 가장 많습니다. echo 명령은 끝에 줄바꿈을 붙이므로 printf \'hello\' | shasum -a 256처럼 계산해야 같은 값이 나옵니다. 윈도우에서 만든 파일은 줄바꿈 문자 자체가 다를 수 있습니다.'],
      ['SHA-256과 SHA-512 중 무엇을 고르나요?', '비교할 상대가 쓰는 알고리즘을 따르면 됩니다. 새로 정한다면 널리 쓰이는 SHA-256으로 충분합니다. SHA-512는 결과가 128자로 두 배 길고, 64비트 컴퓨터에서는 큰 데이터를 더 빠르게 처리하기도 합니다.'],
    ],
  },
  'color-converter': {
    intro: '디자인 파일에는 HEX로, 코드에는 RGB나 HSL로 적힌 색을 맞춰야 할 때 쓰는 색상 변환기입니다. HEX 값을 넣으면 HEX, RGB, RGBA, HSL, CMYK 다섯 가지 표기가 한 번에 나옵니다. 슬라이더로 색을 조절하면서 미리보기를 확인할 수 있어 버튼 색이나 차트 색을 조금씩 바꿔 볼 때도 편합니다.',
    steps: [
      'HEX 입력란에 #10b981 같은 값을 넣거나 색상 선택기에서 색을 고릅니다. #은 빼도 되고 3자리 표기도 됩니다.',
      'RGB 값만 알고 있다면 R, G, B 슬라이더를 그 숫자에 맞춥니다.',
      '더 밝거나 어두운 색이 필요하면 H는 그대로 두고 L 슬라이더만 움직입니다.',
      '필요한 표기 옆의 복사 버튼을 눌러 CSS나 디자인 문서에 붙여넣습니다.',
    ],
    examples: [
      { title: 'HEX를 다른 표기로 바꾸기', input: '#10B981', output: 'rgb(16, 185, 129)\nhsl(160, 84%, 39%)\ncmyk(91%, 0%, 30%, 27%)', note: '16진수 두 자리씩이 빨강, 초록, 파랑입니다. 10은 16, B9는 185, 81은 129가 됩니다.' },
      { title: '흰 글자가 읽히는 버튼 색 찾기', input: '#10B981 → #047857', output: '흰 글자와의 명암비 2.54:1 → 5.48:1', note: '웹 접근성 지침(WCAG AA)은 본문 글자에 4.5:1 이상을 요구합니다. 같은 초록 계열에서 명도를 39%에서 24%로 낮추면 기준을 넘습니다. 명암비는 이 도구가 계산하지 않으므로 별도 검사기로 확인하세요.' },
    ],
    limits: [
      'HSL과 CMYK는 정수로 반올림해 표시합니다. HSL을 다시 HEX로 바꾸면 원래 값과 조금 다를 수 있으니 HEX를 기준값으로 보관하세요.',
      'CMYK는 단순 공식으로 계산한 참고값입니다. 실제 인쇄 색은 용지와 잉크, 색상 프로파일에 따라 달라집니다.',
      '입력란에는 HEX만 넣을 수 있습니다. rgb(16, 185, 129) 같은 문자열이나 red 같은 색 이름은 인식하지 않습니다.',
      '투명도는 #10B98180처럼 8자리 HEX로 넣으면 RGBA에 표시됩니다. HSL 표기에는 투명도가 나오지 않습니다.',
      '8자리 HEX를 넣은 뒤 색상 선택기로 색을 바꾸면 투명도가 사라지고 불투명한 6자리 값이 됩니다. 이때는 끝의 두 자리를 다시 입력하세요.',
    ],
    faq: [
      ['3자리 HEX와 6자리 HEX는 어떻게 다른가요?', '3자리는 각 글자를 한 번씩 반복한 줄임 표기입니다. #0af는 #00aaff와 같은 색입니다. 두 글자씩 같은 색만 줄여 쓸 수 있습니다.'],
      ['같은 색인데 화면마다 다르게 보이는 이유는 무엇인가요?', '모니터의 밝기와 색 영역, 야간 모드 설정이 다르기 때문입니다. 코드의 값이 같다면 색 정의는 같습니다. 중요한 색은 여러 기기에서 직접 확인하는 것이 좋습니다.'],
    ],
  },
};

const EN: Record<string, ToolGuide> = {
  'json-formatter': {
    intro: 'JSON copied from an API response or a log usually arrives as one long line. This formatter checks the syntax as soon as you paste and shows both an indented version and a minified one. Use it to review a config file, read a webhook payload or tidy an example before it goes into documentation.',
    steps: [
      'Paste your JSON into the input box. Checking starts immediately, so there is no button to press.',
      'Pick 2 or 4 spaces under Indent, or choose Minify to remove all the whitespace.',
      'If a red error appears, look at the character just before the reported position. The real cause is often slightly earlier than the place where parsing stopped.',
      'When the result turns green, copy it into your code, ticket or document.',
    ],
    examples: [
      { title: 'Tidy a one-line API response', input: '{"id":7,"tags":["new","sale"],"stock":null}', output: '{\n  "id": 7,\n  "tags": [\n    "new",\n    "sale"\n  ],\n  "stock": null\n}', note: 'The values stay the same; only line breaks and spaces are added. You can now see how many tags there are and which field is empty.' },
      { title: 'Fix a trailing comma', input: '{"name":"Kim","age":30,}', output: '{"name":"Kim","age":30}', note: 'The input above is reported as an error. JavaScript source code allows a comma after the last item, but the JSON standard does not. Delete that one comma and it passes.' },
    ],
    limits: [
      'JSONC with comments, JSON5 with single quotes and JSONL with one object per line are not standard JSON, so they are reported as errors.',
      'Integers above 9007199254740991 can lose their last digits because of how browsers store numbers. Keep long order numbers and IDs as quoted strings.',
      'If a key appears twice in one object, only the last value survives, and no warning is shown.',
      'The tool checks syntax only. To test for missing fields or wrong value types, use a JSON Schema validator.',
      'The whole text is checked again after every edit. Files of several megabytes can freeze the page for a moment, so paste only the part you need.',
    ],
    faq: [
      ['Can I minify JSON as well?', 'Yes. Choose Minify under Indent, or copy the minified version shown below the result. Only whitespace is removed, so the data is identical.'],
      ['Why did the order of my keys change?', 'Ordinary text keys keep their original order. Keys that look like whole numbers, such as "1" and "2", are moved to the front in ascending order by the browser. Order has no meaning in a JSON object, so the data is still the same.'],
    ],
  },
  'base64-encoder-decoder': {
    intro: 'Base64 represents any data using only letters, digits and a few symbols, which makes it safe to carry inside JSON, email or an HTTP header. This tool encodes text as UTF-8, so accents, Korean and emoji all work, and it turns a Base64 string you received back into readable text.',
    steps: [
      'Choose encode to turn text into Base64, or decode to turn Base64 back into text.',
      'Type or paste your value. The result appears at once, with character and byte counts.',
      'Turn on URL-safe if the value will go into a URL or file name. It swaps + for - and / for _, and drops the = signs at the end.',
      'Copy the result, or press Use output as input and switch the mode to confirm that you get the original back.',
    ],
    examples: [
      { title: 'Encode a short text', input: 'Hello, World!', output: 'SGVsbG8sIFdvcmxkIQ==', note: 'The input is 13 bytes. Every 3 bytes become 4 characters, and the last incomplete group is padded with = signs, giving 20 characters.' },
      { title: 'Standard and URL-safe output compared', input: 'subject?>>', output: 'Standard  c3ViamVjdD8+Pg==\nURL-safe  c3ViamVjdD8-Pg', note: 'Both lines hold the same data. A + in a query string can be read as a space, so use the second form in links.' },
    ],
    limits: [
      'Base64 is not encryption. A password or API key encoded this way can be read by anyone with a decoder like this one.',
      'The tool handles text only. Base64 that came from an image or PDF does not decode to valid UTF-8 text, so it produces an error.',
      'Values that contain - or _ need the URL-safe option when decoding. Without it they are rejected as invalid.',
      'Output is about 33% larger than the source, so embedding big images in HTML or CSS slows a page down.',
    ],
    faq: [
      ['What does the = at the end of Base64 mean?', 'It is padding. When the source length is not a multiple of 3 bytes, standard Base64 adds one or two = signs to complete the last group. URL-safe values often leave them out.'],
      ['Why does decoding fail?', 'Usually part of the string was cut off while copying, the value is URL-safe and the option is off, or the original was a file rather than text. If it starts with something like data:image/png;base64, remove that prefix first.'],
    ],
  },
  'jwt-decoder': {
    intro: 'A JWT (JSON Web Token) carries login or permission data between services. It has three parts separated by dots: header, payload and signature. The first two are JSON encoded as Base64URL, so they can be read without a key. When a session ends unexpectedly or an API returns 401, checking the expiry and audience inside the token is a good first step.',
    steps: [
      'Copy the token from your browser developer tools or a server log and paste it in. Leave out the word Bearer and the space after it.',
      'Look at alg in the header. HS256 means a shared secret is used; RS256 means the token is verified with a public key.',
      'Compare iss, aud, sub and any role claims in the payload with the environment you are testing.',
      'If the token has an exp claim, a banner shows whether it has expired and how much time is left. Times for iat, exp and nbf are shown in your own time zone.',
    ],
    examples: [
      { title: 'Read a payload', input: 'eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ', output: '{\n  "sub": "1234567890",\n  "name": "John Doe",\n  "iat": 1516239022\n}', note: 'This is the middle part of the token you get from Load sample. The iat value 1516239022 is 18 January 2018, 01:30:22 UTC.' },
      { title: 'Work out how long a token lasts', input: '"iat": 1767225600, "exp": 1767229200', output: '1767229200 - 1767225600 = 3600 seconds (1 hour)', note: 'Subtract iat from exp to get the lifetime. Both are in seconds, not milliseconds. A value set in milliseconds by mistake puts the expiry tens of thousands of years away.' },
    ],
    limits: [
      'The signature is not verified. Seeing readable claims does not prove that the token is genuine.',
      'The expiry banner uses the clock on your device, so it can disagree with the server if your clock is wrong.',
      'Only signed tokens with three parts are supported. Encrypted tokens (JWE) with five parts, and tokens with an empty signature, show an error.',
      'A live token works like a password. Do not leave unexpired production tokens in chats, issues or screenshots.',
    ],
    faq: [
      ['Is the content of a JWT encrypted?', 'Not in an ordinary signed token. It is only Base64URL encoded, so anyone who holds the token can read it. Never put passwords or national ID numbers in the payload.'],
      ['Why do I get a 401 when the token has not expired?', 'The signing key may have been rotated, aud or iss may not match the server settings, or the token may come from another environment. The server can also have revoked it, so check the server log too.'],
    ],
  },
  'qr-code-generator': {
    intro: 'Create a QR code for a menu, poster, business card or product label. Choose a web address, plain text, Wi-Fi, email or phone number and the preview updates as you type. The content is stored in the code itself, so the code does not expire and does not pass through this site when someone scans it.',
    steps: [
      'Choose url, text, wifi, email or tel and enter the content. Write web addresses in full, including https://.',
      'Set the size (100 to 800 px), margin and colors. A dark code on a light background scans best.',
      'Scan the preview with your phone and confirm that it opens the right destination.',
      'Download PNG for web pages and documents, or SVG for print and large formats, where edges need to stay sharp.',
    ],
    examples: [
      { title: 'A web address', input: 'https://handytoolkit.online', output: 'A QR code of 29 × 29 modules', note: 'A short address of 27 characters needs few modules, so it scans well even on a small label. Long tracking parameters add modules and make the code denser.' },
      { title: 'Guest Wi-Fi', input: 'Name: Cafe-Guest / Password: latte2026 / Security: WPA', output: 'WIFI:T:WPA;S:Cafe-Guest;P:latte2026;;', note: 'This is the text stored in the code. Guests can join without typing the password. Anyone who sees the code can also read the password, so use it for a guest network only.' },
    ],
    limits: [
      'You cannot change the destination later or count scans. If the address may change, encode a short link that you control.',
      'Wi-Fi names or passwords that contain a semicolon, comma, colon, backslash or double quote may fail to connect, because this tool does not escape those characters.',
      'Error correction is fixed at level M, which recovers about 15% damage. A large logo over the middle can make the code unreadable.',
      'Capacity is limited. If the preview stops updating after you paste a long text, shorten it or link to a page instead.',
    ],
    faq: [
      ['Do these QR codes expire?', 'No. The content is stored directly in the image, so the code keeps working. If the web page it points to is removed, scanning the code will no longer open anything useful.'],
      ['How large should a printed QR code be?', 'A common rule of thumb is one tenth of the scanning distance. For a poster scanned from 1 metre away, make each side about 10 cm. Keep an empty border around the code, because a margin of 0 makes it harder to detect.'],
    ],
  },
  'password-generator': {
    intro: 'Passwords that people invent tend to contain names, years or keyboard patterns. This generator picks each character with your browser’s cryptographic random source (crypto.getRandomValues), so there is no pattern to guess. Use it for a new account, to replace a leaked password, or to set up test users.',
    steps: [
      'Set the length anywhere from 8 to 64 characters. It starts at 20.',
      'Turn on the character types that the website accepts: uppercase, lowercase, digits and symbols.',
      'If you will have to type the password by hand, turn on Exclude 0Oo1lI to leave out characters that look alike.',
      'Choose how many to create, from 1 to 50, then copy the one you want straight into your password manager.',
    ],
    examples: [
      { title: 'Default settings: 20 characters, all types', input: 'Length 20 / 85 possible characters', output: 'Entropy 128 bits · Excellent', note: 'Entropy measures how many combinations an attacker would have to consider. Each extra bit doubles that number.' },
      { title: 'Short and complex or long and simple', input: 'A) 8 characters, all types\nB) 12 characters, lowercase only', output: 'A) 51 bits\nB) 56 bits', note: 'Twelve random lowercase letters are harder to guess than eight characters with symbols. Adding length helps more than adding character types.' },
    ],
    limits: [
      'Characters are drawn completely at random, so a password is not guaranteed to include every type you turned on. If a site insists on a digit and yours has none, generate again.',
      'Nothing is saved. Once you close the page or change a setting, earlier passwords cannot be recovered.',
      'A strong password does not help if you type it into a fake login page. Turn on two-factor authentication for important accounts.',
      'The copied value stays on your clipboard. On a shared computer, copy something else afterwards to replace it.',
      'The tool does not create passphrases made of words. For a password you have to memorise and type, four or five unrelated words are a good alternative.',
    ],
    faq: [
      ['Is it safe to use an online password generator?', 'This one creates passwords in your browser and sends them nowhere. If you want to be sure, open the page, disconnect from the internet and generate one. It works the same way offline.'],
      ['How many bits of entropy are enough?', 'The tool labels 60 bits and above as Strong, and 80 bits and above as Excellent. We suggest at least 80 bits for ordinary accounts. With all character types turned on, that takes 13 characters.'],
    ],
  },
  'uuid-generator': {
    intro: 'A UUID is a 128-bit identifier written as 32 hexadecimal digits with hyphens. Any machine can create one without asking a central server, and the chance of a duplicate is negligible. This generator supports v4 (random), v7 (sortable by creation time) and nil (all zeros).',
    steps: [
      'Choose a version. Use v4 when you have no special requirement, and v7 for database primary keys.',
      'Set how many you need, from 1 to 100.',
      'Match the format your system expects with the UPPERCASE and Hyphens options.',
      'Press Generate, then copy a single value or use Copy all to get a list with one UUID per line.',
    ],
    examples: [
      { title: 'Read the creation time from a v7 UUID', input: '017f22e2-79b0-7cc3-98c4-dc0c0c07398f', output: '017f22e279b0 (hex) = 1645557742000 ms\n2022-02-22 19:22:22 UTC', note: 'This example comes from the standard, RFC 9562. The first 12 digits are the creation time, so sorting the text also sorts by age. The 7 at the start of the third group is the version.' },
      { title: 'The same value without hyphens', input: '017f22e2-79b0-7cc3-98c4-dc0c0c07398f', output: '017f22e279b07cc398c4dc0c0c07398f', note: 'The text shrinks from 36 to 32 characters but the value is unchanged. Pick one format for all systems, because a plain text comparison treats the two as different.' },
    ],
    limits: [
      'A v7 UUID reveals when it was created. For public IDs that must not show a signup or order time, use v4.',
      'Do not use UUIDs as password reset links or session keys. Those need dedicated tokens that can expire and be revoked.',
      'Values of v7 created in one batch can share the same millisecond, and their order within that millisecond is not guaranteed.',
      'The nil UUID means “no value”. Using it as a real identifier guarantees collisions.',
      'v7 takes the time from your device. If several machines create IDs, differences between their clocks can put values out of order, so store the exact creation time in its own field.',
    ],
    faq: [
      ['Should I use UUID v4 or v7?', 'Choose v7 for data that keeps growing, such as database primary keys. New values land near the end of the index, which keeps inserts efficient. Choose v4 when the creation time must stay private or you only need test values.'],
      ['Can two UUIDs ever be the same?', 'In theory yes, but not in practice. A v4 UUID has 122 random bits, so even after a billion of them the chance of a single duplicate is about 1 in 10 quintillion. A unique constraint in the database is still good practice.'],
    ],
  },
  'hash-generator': {
    intro: 'A hash condenses data of any length into a value of fixed length. The same input always gives the same result, which makes it a quick way to confirm that two texts are identical. This generator calculates MD5, SHA-1, SHA-256, SHA-384 and SHA-512 together while you type.',
    steps: [
      'Paste the exact text you want to check. Spaces and line breaks at either end affect the result.',
      'Find out which algorithm the other value uses. If you do not know, go by length: 32 characters is MD5, 40 is SHA-1 and 64 is usually SHA-256.',
      'Press Copy on the matching row.',
      'Compare it with the value in your release notes or log. This tool prints lowercase, and a difference in letter case alone does not matter.',
    ],
    examples: [
      { title: 'SHA-256 of “hello”', input: 'hello', output: '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824', note: 'Every correct program gives this same value, so you can use it to test your own code.' },
      { title: 'The same word with a capital H', input: 'Hello', output: '185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969', note: 'One changed letter leaves nothing recognisable. You cannot judge how similar two texts are by comparing their hashes.' },
    ],
    limits: [
      'There is no way to turn a hash back into its text here. Short or common phrases can still be found in precomputed tables, so do not treat their hashes as secret.',
      'Different inputs with the same MD5 or SHA-1 value can be made on purpose. Use SHA-256 or stronger for security, and keep the older two for comparing with legacy systems.',
      'To store passwords, use Argon2 or bcrypt, which add a salt and repeated work. A plain hash is too fast to be safe.',
      'Only text is supported. For a file, use a terminal command such as shasum -a 256 filename.',
    ],
    faq: [
      ['Why does my terminal give a different hash?', 'The usual cause is a line break. The echo command adds one at the end, so run printf \'hello\' | shasum -a 256 to get the same value. Files made on Windows may also use different line-break characters.'],
      ['Should I choose SHA-256 or SHA-512?', 'Use whichever algorithm the value you are comparing with uses. For a new project, the widely supported SHA-256 is enough. SHA-512 output is twice as long, at 128 characters, and can be faster on large data on 64-bit computers.'],
    ],
  },
  'color-converter': {
    intro: 'Design files often list colors as HEX while code uses RGB or HSL. Enter a HEX value and this converter shows HEX, RGB, RGBA, HSL and CMYK at the same time. The sliders and live preview also help when you want to nudge a button or chart color without losing track of the exact value.',
    steps: [
      'Type a value such as #10b981 in the HEX field, or use the color picker. The # is optional, and three-digit values work too.',
      'If you only have RGB numbers, move the R, G and B sliders to match them.',
      'For a lighter or darker shade, leave H alone and move only the L slider.',
      'Press Copy next to the notation you need and paste it into your CSS or design notes.',
    ],
    examples: [
      { title: 'Convert HEX to the other formats', input: '#10B981', output: 'rgb(16, 185, 129)\nhsl(160, 84%, 39%)\ncmyk(91%, 0%, 30%, 27%)', note: 'Each pair of hexadecimal digits is one channel: 10 is 16 red, B9 is 185 green and 81 is 129 blue.' },
      { title: 'Find a button color that suits white text', input: '#10B981 → #047857', output: 'Contrast with white 2.54:1 → 5.48:1', note: 'The WCAG AA guideline asks for at least 4.5:1 for body text. Staying in the same green range and lowering lightness from 39% to 24% passes. This tool does not calculate contrast, so confirm it with a contrast checker.' },
    ],
    limits: [
      'HSL and CMYK are rounded to whole numbers. Converting HSL back to HEX can give a slightly different color, so keep the HEX value as your reference.',
      'CMYK comes from a simple formula. Printed color depends on paper, ink and the color profile.',
      'The input field accepts HEX only. Text such as rgb(16, 185, 129) or a color name such as red is not recognised.',
      'For transparency, enter eight digits such as #10B98180 and read the RGBA row. The HSL row does not include transparency.',
      'If you enter eight digits and then use the color picker, the transparency is dropped and you get an opaque six-digit value. Type the last two digits again.',
    ],
    faq: [
      ['What is the difference between 3-digit and 6-digit HEX?', 'The short form repeats each digit, so #0af is the same color as #00aaff. Only colors whose pairs are doubled digits can be shortened.'],
      ['Why does the same color look different on another screen?', 'Brightness, color range and night mode vary between displays. If the code value is the same, the color definition is the same. Check important colors on several devices.'],
    ],
  },
};

export const toolGuide = (locale: string, tool: string): ToolGuide | undefined => (locale === 'en' ? EN : KO)[tool];
