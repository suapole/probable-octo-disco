# 바른걸음연구소 청주지웰점 — 랜딩페이지 PRD v2.0

> **슬로건**: "아팠던 내가, 사람을 건강하게 합니다."
> **기술 스택**: Next.js 14 (App Router) · TypeScript · shadcn/ui · Tailwind CSS · Vercel
> **작성일**: 2026년 5월 10일 | **버전**: v2.0

---

## 목차
1. 프로젝트 개요
2. 기술 스택 상세
3. 세일즈 섹션 구성 (7단계)
4. 컴포넌트 목록표
5. Next.js App Router 폴더 구조
6. 기능 요구사항
7. 디자인 시스템
8. 배포 & 운영
9. 콘텐츠 준비 체크리스트

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **센터명** | 바른걸음연구소 청주지웰점 |
| **목표** | 만성 통증(허리·무릎) 보유자 대상 무료 체험 신청 유도 |
| **타겟** | 재활·건강관리가 필요한 만성 통증 보유자 (30~50대 중심) |
| **전환 액션** | 무료 체험 신청 폼 제출 (이름 + 연락처 + 고민/증상) |
| **톤 & 무드** | 웰니스 — 자연스럽고 건강한 느낌, 따뜻한 신뢰감, 전문성 |
| **디바이스** | 모바일 퍼스트 (인스타그램·카카오 광고 클릭 유입 기준) |

---

## 2. 기술 스택 상세

| 레이어 | 기술 | 버전 | 비고 |
|--------|------|------|------|
| 프레임워크 | Next.js (App Router) | 14.x | SSG 우선, ISR 지원 |
| 언어 | TypeScript | 5.x | strict 모드 |
| UI 컴포넌트 | shadcn/ui | latest | Radix UI 기반 |
| 스타일 | Tailwind CSS | 3.x | CSS Variables 활용 |
| 폼 처리 | React Hook Form + Zod | latest | 클라이언트 유효성 검사 |
| 이메일 수신 | Resend API | latest | 신청 알림 이메일 |
| 스프레드시트 | Google Sheets API | v4 | 신청 데이터 적재 |
| 분석 | GA4 + Meta Pixel | - | 전환 이벤트 추적 |
| 배포 | Vercel | - | Edge Network, 자동 배포 |
| 이미지 최적화 | next/image | - | WebP 자동 변환, lazy load |

### 패키지 설치 명령어
```bash
npx create-next-app@latest bareun-landing --typescript --tailwind --app
cd bareun-landing
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card badge separator accordion dialog sheet
npm install react-hook-form zod @hookform/resolvers
npm install resend
npm install @radix-ui/react-scroll-area framer-motion
```

---

## 3. 세일즈 섹션 구성 — 7단계

> **세일즈 흐름**: 문제제기 → 동종업계 문제점 → 차별화 → 해결방안 → 권위세우기 → 또다른 문제제기 → CTA

---

### SECTION 01 — 문제제기 (Hero)

**목적**: 타겟의 핵심 고통을 정확히 짚어 "이건 나 얘기다" 순간을 만든다.

#### 헤드라인 + 서브카피 예시

```
[헤드라인]
허리·무릎이 아파서 병원을 다녀봤지만,
왜 계속 재발하는지 모르셨나요?

[서브카피]
통증의 원인은 '아픈 부위'가 아닌 '움직임의 패턴'에 있습니다.
발부터 전신을 분석하는 바른걸음연구소가 그 이유를 찾아드립니다.

[CTA 버튼]
지금 무료 체험 신청하기 →
```

#### 사용할 shadcn 컴포넌트

| 컴포넌트 | 용도 |
|----------|------|
| `Button` | CTA 버튼 (variant="default", size="lg") |
| `Badge` | "청주 지웰점", "소규모 프라이빗" 뱃지 |

#### 타겟 심리/감정 목표

- **감정**: "맞아, 나 병원 가봤는데 또 재발했잖아" — 깊은 공감과 자기 인식
- **심리 전환**: '또 어딘가에서 스트레칭만 알려주겠지' 불신 → '여긴 다를 수도 있겠다' 기대

#### 전환율 높이는 CRO 포인트

- Hero 영역 내 CTA 버튼을 fold 안에 반드시 노출 (모바일 기준 600px 이내)
- 배경 이미지: 실제 센터 공간 사진 (스톡 이미지 금지) — 신뢰도 직접 연결
- 헤드라인에 숫자 없이 감정 언어만 사용 — "왜 계속 재발하는지"는 경험자만 쓰는 표현
- 스크롤 유도 arrow 애니메이션 추가 (bounce 효과)
- 플로팅 CTA 버튼: 스크롤 300px 이후 하단 고정 노출

---

### SECTION 02 — 동종업계 문제점

**목적**: "일반 필라테스·요가 센터와 뭐가 다른가?" 의심을 먼저 꺼내 선제적으로 해소한다.

#### 헤드라인 + 서브카피 예시

```
[헤드라인]
많은 운동 센터들이 이렇게 말합니다

[서브카피]
"코어 운동하면 허리 좋아져요."
"스트레칭 꾸준히 하면 나아져요."
"통증 있으면 물리치료 병행하세요."

— 하지만 이 말을 듣고도 낫지 않으셨다면?
그 운동들이 '당신의 몸'에 맞지 않았기 때문입니다.

[서브카피 2]
일반적인 수업은 모두에게 같은 동작을 가르칩니다.
당신의 발 아치, 보행 습관, 관절 정렬을 분석하지 않은 채로요.
```

#### 사용할 shadcn 컴포넌트

| 컴포넌트 | 용도 |
|----------|------|
| `Card` | "기존 센터의 한계" 3가지 카드 리스트 |
| `Badge` | "흔한 말" 강조 뱃지 |
| `Separator` | 섹션 내 구분선 |

#### 타겟 심리/감정 목표

- **감정**: "맞아, 나도 그런 말만 들었어" — 분노·허탈감 공감
- **심리 전환**: 막연한 불신 → "이 센터는 다른 접근을 하는구나" 인식 이동

#### 전환율 높이는 CRO 포인트

- 카드 3개: ① 획일적 동작 지도 ② 통증 부위만 보는 근시안적 접근 ③ 재발 방지 없는 단기 처방
- 각 카드에 ❌ 아이콘 → 다음 섹션에서 ✅ 아이콘과 대비
- 타겟이 이미 경험한 실패를 구체적으로 명시 (설득력 극대화)

---

### SECTION 03 — 차별화

**목적**: 바른걸음연구소만의 '발 → 전신' 접근법을 시각적으로 각인시킨다.

#### 헤드라인 + 서브카피 예시

```
[헤드라인]
바른걸음연구소는 다릅니다
— 몸의 '원인'을 찾는 움직임 교정 시스템

[서브카피]
허리가 아파도, 무릎이 아파도
우리는 먼저 '발'을 봅니다.
발 아치의 무너짐, 잘못된 보행 패턴이
전신의 불균형을 만들기 때문입니다.
```

#### 차별점 카드 (4개)

```
[카드 1] 🦶 발 아치·보행 분석
전용 발 측정 시스템으로 아치 구조와
보행 습관을 정밀 분석합니다.

[카드 2] 🇩🇪 독일식 코어앤바디 프로그램
검증된 독일식 방법론으로
코어와 전신 움직임을 재교육합니다.

[카드 3] 🎯 소규모 프라이빗 맞춤 수업
1:1~소수 정예 수업으로
당신의 몸에만 집중합니다.

[카드 4] 👟 교정구 제작 & 일상 연장 케어
수업 후에도 기능성 교정구와
보행 습관 관리로 효과를 이어갑니다.
```

#### 사용할 shadcn 컴포넌트

| 컴포넌트 | 용도 |
|----------|------|
| `Card`, `CardHeader`, `CardContent` | 차별점 4개 카드 |
| `Badge` | "독일식", "전용 시스템" 강조 |
| `Separator` | 카드 내 구분선 |

#### 타겟 심리/감정 목표

- **감정**: "이거 진짜 다른 접근이네" — 호기심과 신선함
- **심리 전환**: 회의적 비교 → "이 방법을 한 번 경험해보고 싶다"

#### 전환율 높이는 CRO 포인트

- Before(기존 센터) / After(바른걸음) 시각적 비교표 병행
- 4개 카드: 모바일에서 세로 스택, PC에서 2x2 그리드
- "독일식"이라는 키워드로 외부 검증 이미지 활용

---

### SECTION 04 — 해결방안 (프로그램 소개)

**목적**: 구체적인 수업 과정을 보여줘 "이게 나한테 맞는 해결책이다" 확신을 만든다.

#### 헤드라인 + 서브카피 예시

```
[헤드라인]
바른걸음연구소의 해결 과정

[서브카피]
처음 오시는 분은 이렇게 시작합니다.
발 측정 → 움직임 분석 → 맞춤 운동 설계 → 교정 수업 진행

[스텝 설명]
STEP 1. 발 아치·보행 정밀 측정 (15분)
STEP 2. 체형·움직임 패턴 분석 (15분)
STEP 3. 개인 맞춤 운동 방향 설계
STEP 4. 소규모 프라이빗 수업 시작
STEP 5. 기능성 교정구 + 일상 습관 관리 병행
```

#### 사용할 shadcn 컴포넌트

| 컴포넌트 | 용도 |
|----------|------|
| `Accordion` | 프로그램 FAQ (필라테스/요가/재활/보행교정) |
| `Card` | STEP 카드 (번호 + 아이콘 + 설명) |
| `Badge` | "무료 체험 포함", "소요시간" 표시 |
| `Separator` | 스텝 사이 구분 |

#### 타겟 심리/감정 목표

- **감정**: "체계적이네, 주먹구구식이 아니구나" — 안도감·신뢰
- **심리 전환**: 막연한 기대 → "첫 방문에 뭘 하는지 알겠다" 구체적 상상

#### 전환율 높이는 CRO 포인트

- 5단계 프로세스를 수직 타임라인으로 시각화
- "무료 체험은 STEP 1~2를 무료로 경험하는 시간입니다" 문구로 체험 가치 명시
- Accordion으로 프로그램 상세 정보 제공 (페이지 길이 최적화)

---

### SECTION 05 — 권위세우기 (강사 + 후기)

**목적**: 강사의 실제 경험과 회원 후기로 "믿을 수 있는 곳"이라는 확신을 형성한다.

#### 헤드라인 + 서브카피 예시

```
[헤드라인]
"아팠던 내가, 사람을 건강하게 합니다."

[서브카피]
저도 오랜 시간 몸의 불균형으로 고생했습니다.
그 과정에서 폴댄스, 재활 운동, 움직임 분석을 직접 배우고
몸이 변화하는 원리를 몸으로 이해했습니다.
그래서 어떤 선생님보다 '아픈 몸의 감각'을 잘 압니다.

[강사 자격 뱃지 예시]
· 바른걸음연구소 공식 인증 강사
· 독일식 코어앤바디 수료
· 재활 운동 지도사
· 폴댄스 강사 경력 N년
```

#### 후기 카드 예시

```
[후기 1] ★★★★★
"10년 넘게 허리가 아팠는데, 여기 와서 발 문제였다는 걸 처음 알았어요.
3개월 후 계단 오르는 게 이렇게 편해질 줄은 몰랐습니다." — 4**님

[후기 2] ★★★★★
"다른 곳은 다 똑같은 동작만 가르쳤는데, 여기는 저만 보는 것 같았어요.
선생님이 제 걸음걸이를 보고 바로 원인을 짚어주셔서 신기했어요." — 5**님

[후기 3] ★★★★★
"무릎 통증으로 운동을 포기했었는데 다시 시작할 수 있게 됐어요.
소규모라 질문도 편하게 할 수 있고 케어가 세밀해서 너무 좋아요." — 3**님
```

#### 사용할 shadcn 컴포넌트

| 컴포넌트 | 용도 |
|----------|------|
| `Card`, `CardContent` | 강사 프로필 카드, 후기 카드 |
| `Badge` | 강사 자격/경력 뱃지 |
| `Separator` | 강사 소개와 후기 구분 |
| `Avatar` | 강사 프로필 이미지 (shadcn Avatar) |

#### 타겟 심리/감정 목표

- **감정**: "직접 아파봤던 사람이구나" — 강력한 감정적 동일시
- **심리 전환**: '좋아 보이지만 나랑 맞을까?' 의구심 → 후기로 사회적 증거 완성

#### 전환율 높이는 CRO 포인트

- 강사 이야기: 자격증 나열보다 "나도 아팠던 사람" 스토리 우선
- 후기 카드: 별점 ★ + 이니셜 + 구체적 증상/결과 필수 (모호한 후기 배제)
- 후기 3개 이상 → 자동 슬라이드 캐러셀 또는 그리드 배치

---

### SECTION 06 — 또다른 문제제기 (긴급성 부여)

**목적**: 행동하지 않을 때의 리스크를 보여줘 "지금 신청해야겠다"는 긴급성을 만든다.

#### 헤드라인 + 서브카피 예시

```
[헤드라인]
그냥 두면 어떻게 될까요?

[서브카피]
통증을 참고 지내다 보면

→ 보상 움직임으로 다른 관절에 2차 손상
→ 잘못된 보행 패턴이 습관으로 굳어짐
→ 나중엔 더 긴 시간, 더 많은 비용이 필요

지금 몸이 보내는 신호를 무시하지 마세요.
바른걸음연구소의 무료 체험으로 먼저 확인해보세요.
```

#### 사용할 shadcn 컴포넌트

| 컴포넌트 | 용도 |
|----------|------|
| `Card` | 3가지 리스크 카드 (→ 화살표 강조) |
| `Badge` | "방치 시 위험" 경고 뱃지 |
| `Button` | 섹션 내 CTA 버튼 |

#### 타겟 심리/감정 목표

- **감정**: "맞아, 계속 미루다가 더 나빠질 수도 있겠다" — 가벼운 공포·각성
- **심리 전환**: "나중에 해도 되겠지" 미루기 → "지금 해야겠다" 행동 의지

#### 전환율 높이는 CRO 포인트

- 화살표(→) 연결로 악화 흐름을 시각적 시퀀스로 표현
- "무료 체험"이므로 비용 부담 없음을 이 섹션에서 다시 강조
- 의학적 과장 없이 일상적 경험 언어로 서술 (신뢰도 유지)

---

### SECTION 07 — CTA (무료 체험 신청 폼)

**목적**: 모든 세일즈 과정을 거친 방문자가 마찰 없이 신청할 수 있게 한다.

#### 헤드라인 + 서브카피 예시

```
[헤드라인]
지금 바로 무료 체험을 신청하세요

[서브카피]
발 측정 + 체형 분석 + 첫 수업 체험을
부담 없이 먼저 경험해보실 수 있습니다.
(체험 후 등록 압박 없이 편하게 결정하세요)

[폼 필드]
· 이름 *
· 연락처 * (숫자만 입력)
· 주요 고민 (복수 선택)
  ☐ 허리 통증  ☐ 무릎 불편  ☐ 발바닥 통증
  ☐ 체형 교정  ☐ 보행 교정  ☐ 기타
· 자유 입력 (선택)

[제출 버튼]
무료 체험 신청하기 →

[제출 후 메시지]
신청이 완료되었습니다 🎉
빠른 시일 내에 연락드리겠습니다.
카카오 채널로도 편하게 문의주세요.
```

#### 사용할 shadcn 컴포넌트

| 컴포넌트 | 용도 |
|----------|------|
| `Form` (RHF + shadcn) | 폼 전체 래퍼 |
| `Input` | 이름, 연락처 |
| `Checkbox` | 고민 항목 복수 선택 |
| `Textarea` | 자유 입력 |
| `Button` | 제출 버튼 (size="lg", full width) |
| `Label` | 폼 레이블 |
| `Badge` | "무료", "부담 없음" 강조 |
| `Dialog` | 제출 완료 팝업 |

#### 타겟 심리/감정 목표

- **감정**: "무료니까 일단 신청해봐야겠다" — 낮은 진입 장벽 인식
- **심리 전환**: 결정 망설임 → "이름이랑 전화번호만 넣으면 되잖아" 행동

#### 전환율 높이는 CRO 포인트

- 폼 필드 최소화: 이름 + 연락처 (필수 2개) + 고민 선택 (선택)
- "등록 압박 없음" 문구로 거부감 사전 차단
- 체크박스 고민 선택 → 강사가 미리 준비할 수 있다는 실용적 이유 제공
- 개인정보 동의 문구 간결하게 ("연락 목적으로만 사용되며 외부 제공 없음")
- 카카오 채널 대안 제공 (폼 싫어하는 사용자 대비)
- 제출 버튼 하단: ⭐ 카카오맵 평점 + 후기 수 표시 (마지막 신뢰 신호)

---

## 4. 컴포넌트 목록표

### shadcn/ui 컴포넌트

| 컴포넌트 | 파일 경로 | 사용 섹션 |
|----------|-----------|-----------|
| Button | components/ui/button.tsx | 전 섹션 CTA |
| Card, CardHeader, CardContent, CardFooter | components/ui/card.tsx | 02, 03, 04, 05, 06 |
| Badge | components/ui/badge.tsx | 01, 02, 03, 05, 07 |
| Separator | components/ui/separator.tsx | 02, 03, 05 |
| Accordion, AccordionItem | components/ui/accordion.tsx | 04 |
| Form, FormField, FormItem | components/ui/form.tsx | 07 |
| Input | components/ui/input.tsx | 07 |
| Textarea | components/ui/textarea.tsx | 07 |
| Checkbox | components/ui/checkbox.tsx | 07 |
| Label | components/ui/label.tsx | 07 |
| Dialog, DialogContent | components/ui/dialog.tsx | 07 (완료 팝업) |
| Avatar, AvatarImage | components/ui/avatar.tsx | 05 |
| Sheet | components/ui/sheet.tsx | 모바일 Nav |

### 커스텀 컴포넌트

| 컴포넌트명 | 파일 경로 | 설명 |
|------------|-----------|------|
| HeroSection | components/sections/HeroSection.tsx | Hero 배너, CTA 버튼 |
| ProblemSection | components/sections/ProblemSection.tsx | 문제제기 공감 섹션 |
| IndustryProblemSection | components/sections/IndustryProblemSection.tsx | 동종업계 문제점 |
| DifferentiationSection | components/sections/DifferentiationSection.tsx | 차별화 카드 섹션 |
| SolutionSection | components/sections/SolutionSection.tsx | STEP 해결방안 |
| AuthoritySection | components/sections/AuthoritySection.tsx | 강사 + 후기 |
| UrgencySection | components/sections/UrgencySection.tsx | 또다른 문제제기 |
| CtaFormSection | components/sections/CtaFormSection.tsx | 무료 체험 신청 폼 |
| FloatingCta | components/ui/FloatingCta.tsx | 스크롤 고정 CTA |
| SiteHeader | components/layout/SiteHeader.tsx | 상단 네비게이션 |
| SiteFooter | components/layout/SiteFooter.tsx | 하단 푸터 |
| StepTimeline | components/ui/StepTimeline.tsx | STEP 타임라인 |
| ReviewCarousel | components/ui/ReviewCarousel.tsx | 후기 슬라이더 |
| DifferenceCard | components/ui/DifferenceCard.tsx | 차별화 카드 |
| RiskCard | components/ui/RiskCard.tsx | 리스크 카드 (섹션 06) |

---

## 5. Next.js App Router 폴더 구조

```
bareun-landing/
├── app/
│   ├── layout.tsx              # 루트 레이아웃 (메타데이터, GA4, Meta Pixel)
│   ├── page.tsx                # 랜딩페이지 메인 (섹션 조합)
│   ├── globals.css             # Tailwind 전역 스타일 + CSS Variables
│   ├── favicon.ico
│   └── api/
│       └── submit-form/
│           └── route.ts        # 폼 제출 API (Resend + Google Sheets)
│
├── components/
│   ├── layout/
│   │   ├── SiteHeader.tsx      # 상단 헤더 (로고 + 전화번호 + CTA)
│   │   └── SiteFooter.tsx      # 하단 푸터 (주소, 운영시간, SNS)
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx         # S01: 문제제기 Hero
│   │   ├── IndustryProblemSection.tsx  # S02: 동종업계 문제
│   │   ├── DifferentiationSection.tsx  # S03: 차별화
│   │   ├── SolutionSection.tsx     # S04: 해결방안 STEP
│   │   ├── AuthoritySection.tsx    # S05: 권위 (강사+후기)
│   │   ├── UrgencySection.tsx      # S06: 긴급성
│   │   └── CtaFormSection.tsx      # S07: CTA 폼
│   │
│   └── ui/
│       ├── FloatingCta.tsx         # 플로팅 CTA 버튼
│       ├── StepTimeline.tsx        # STEP 타임라인
│       ├── ReviewCarousel.tsx      # 후기 캐러셀
│       ├── DifferenceCard.tsx      # 차별화 카드
│       ├── RiskCard.tsx            # 리스크 카드
│       └── (shadcn 자동 생성 파일들)
│           ├── button.tsx
│           ├── card.tsx
│           ├── badge.tsx
│           ├── form.tsx
│           ├── input.tsx
│           ├── textarea.tsx
│           ├── checkbox.tsx
│           ├── label.tsx
│           ├── dialog.tsx
│           ├── accordion.tsx
│           ├── avatar.tsx
│           ├── separator.tsx
│           └── sheet.tsx
│
├── lib/
│   ├── utils.ts                # shadcn cn() 유틸
│   ├── validations.ts          # Zod 스키마 (폼 유효성)
│   ├── send-email.ts           # Resend API 래퍼
│   └── google-sheets.ts        # Google Sheets API 래퍼
│
├── hooks/
│   ├── useScrollCta.ts         # 스크롤 위치 감지 (플로팅 CTA)
│   └── useFormSubmit.ts        # 폼 제출 상태 관리
│
├── types/
│   └── form.ts                 # FormData 타입 정의
│
├── public/
│   ├── images/
│   │   ├── hero-bg.jpg         # Hero 배경 (센터 내부)
│   │   ├── instructor.jpg      # 강사 프로필
│   │   ├── program-*.jpg       # 프로그램별 이미지
│   │   └── logo.png            # 바른걸음연구소 로고
│   └── icons/
│       └── favicon.ico
│
├── .env.local                  # 환경 변수 (API 키 등)
├── next.config.ts              # Next.js 설정
├── tailwind.config.ts          # Tailwind 설정 (커스텀 컬러)
├── components.json             # shadcn 설정
└── tsconfig.json
```

---

## 6. 기능 요구사항

| 기능 | 우선순위 | 구현 방법 |
|------|----------|-----------|
| 무료 체험 신청 폼 | P0 필수 | React Hook Form + Zod + API Route |
| 개인정보 동의 체크박스 | P0 필수 | shadcn Checkbox, 미체크 시 제출 불가 |
| 모바일 반응형 | P0 필수 | Tailwind 모바일 퍼스트 breakpoint |
| 폼 서버 API | P0 필수 | /api/submit-form route.ts |
| 이메일 알림 수신 | P1 권장 | Resend API (센터 이메일 발송) |
| Google Sheets 적재 | P1 권장 | Google Sheets API v4 |
| 플로팅 CTA 버튼 | P1 권장 | useScrollCta 훅 + 조건부 렌더 |
| GA4 전환 추적 | P1 권장 | gtag() 폼 제출 이벤트 |
| Meta Pixel 추적 | P1 권장 | fbq('track', 'Lead') |
| 카카오 채널 연결 | P1 권장 | 외부 링크 버튼 |
| 후기 캐러셀 | P2 옵션 | CSS 자동 슬라이드 or Embla Carousel |
| 네이버/카카오 지도 | P2 옵션 | iframe 임베드 |
| OG 메타태그 | P1 권장 | Next.js Metadata API |

### 환경 변수 목록 (.env.local)
```bash
RESEND_API_KEY=re_xxxx
GOOGLE_SHEETS_ID=xxxx
GOOGLE_SERVICE_ACCOUNT_KEY=xxxx
NEXT_PUBLIC_GA4_ID=G-XXXX
NEXT_PUBLIC_META_PIXEL_ID=xxxx
NEXT_PUBLIC_KAKAO_CHANNEL_ID=xxxx
```

---

## 7. 디자인 시스템

### 컬러 팔레트 (Tailwind CSS Variables)

```css
/* globals.css */
:root {
  --color-primary: #4A7C59;       /* 숲 녹색 — CTA, 헤딩 포인트 */
  --color-primary-light: #6A9E77; /* 호버 상태 */
  --color-secondary: #A8C5A0;     /* 연한 세이지 — 배경 accent */
  --color-bg: #F7F4EF;            /* 따뜻한 오프화이트 — 페이지 배경 */
  --color-surface: #FFFFFF;       /* 카드 배경 */
  --color-text: #2D2D2D;          /* 본문 텍스트 */
  --color-text-sub: #777777;      /* 보조 설명 */
  --color-border: #E2DDD6;        /* 카드 테두리 */
  --color-danger: #C0392B;        /* 리스크 섹션 강조 */
}
```

### 타이포그래피

| 요소 | 클래스 | 비고 |
|------|--------|------|
| Hero 헤드라인 | `text-3xl md:text-5xl font-bold` | Noto Sans KR |
| 섹션 타이틀 | `text-2xl md:text-3xl font-semibold` | |
| 서브카피 | `text-base md:text-lg text-muted-foreground` | |
| CTA 버튼 | `text-lg font-semibold` | |
| 캡션 | `text-sm text-muted-foreground` | |

### 모바일 퍼스트 Breakpoint 전략

```
기본 (모바일 < 768px): 단일 컬럼, 풀 너비 버튼
md (≥768px): 2컬럼 그리드
lg (≥1024px): 3~4컬럼 그리드, 최대 너비 1200px
```

---

## 8. 배포 & 운영

### Vercel 배포 설정

```json
// vercel.json
{
  "regions": ["icn1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" }
      ]
    }
  ]
}
```

### 성능 체크리스트

- [ ] Lighthouse 모바일 점수 90+ 목표
- [ ] LCP(Largest Contentful Paint) 2.5초 이내
- [ ] Hero 이미지 priority={true} 설정
- [ ] 폰트 next/font 적용 (FOUT 방지)
- [ ] 모든 이미지 next/image 사용 (WebP 자동 변환)

### 도메인 설정
- Vercel 프로젝트 → Domains → 커스텀 도메인 연결
- HTTPS 자동 적용 (Let's Encrypt)

---

## 9. 콘텐츠 준비 체크리스트

| 콘텐츠 | 담당 | 우선순위 |
|--------|------|----------|
| 센터 내부 고화질 사진 (최소 5장) | 센터 | P0 |
| 강사 프로필 사진 | 센터 | P0 |
| 강사 자격증·경력 텍스트 | 센터 | P0 |
| 실제 회원 후기 3건 (이니셜+증상+변화) | 센터 | P0 |
| 사업자등록번호 | 센터 | P0 |
| 개인정보처리방침 문서 | 센터/법무 | P0 |
| 카카오 채널 URL | 센터 | P1 |
| 인스타그램 계정 | 센터 | P1 |
| 프로그램별 설명 텍스트 | 센터 | P1 |
| 발 측정 시스템 사진 | 센터 | P1 |
| 수신용 이메일 주소 | 센터 | P0 |

---

*본 PRD는 회의 내용 기반 초안입니다. 콘텐츠 및 기능 요건은 개발 착수 전 최종 확인이 필요합니다.*
