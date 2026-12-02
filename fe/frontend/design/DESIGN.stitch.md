---
name: Montage
colors:
  "primary": "#FEECFB"
  "static-white": "#ffffff"
  "static-black": "#000000"
  "label-normal": "#171719"
  "label-strong": "#000000"
  "label-neutral": "#2E2F33E0"
  "label-alternative": "#37383C9C"
  "label-assistive": "#37383C47"
  "label-disable": "#37383C29"
  "status-positive": "#00BF40"
  "status-cautionary": "#FF9200"
  "status-negative": "#FF4242"
  "inverse-label": "#F7F7F8"
  "inverse-primary": "#3385FF"
  "inverse-background": "#1B1C1E"
  "interaction-inactive": "#989BA2"
  "interaction-disable": "#F4F4F5"
  "primary-normal": "#0066FF"
  "primary-strong": "#005EEB"
  "primary-heavy": "#0054D1"
  "fill-normal": "#70737C14"
  "fill-strong": "#70737C29"
  "fill-alternative": "#70737C0D"
  "material-dimmer": "#17171985"
  "background-normal-normal": "#ffffff"
  "background-normal-alternative": "#F7F7F8"
  "background-elevated-normal": "#ffffff"
  "background-elevated-alternative": "#F7F7F8"
  "background-transparent-normal": "#ffffff14"
  "background-transparent-alternative": "#ffffff47"
  "background-status-negative": "#FF424214"
  "background-status-cautionary": "#FF920014"
  "background-status-positive": "#00BF4014"
  "accent-foreground-lime": "#429E00"
  "accent-foreground-cyan": "#0098B2"
  "accent-foreground-lightBlue": "#008DCF"
  "accent-foreground-violet": "#5B37ED"
  "accent-foreground-purple": "#AD36E3"
  "accent-foreground-pink": "#E846CD"
  "accent-foreground-red": "#E52222"
  "accent-foreground-redOrange": "#FF9200"
  "accent-foreground-orange": "#FF9200"
  "accent-foreground-green": "#00BF40"
  "accent-foreground-blue": "#0066FF"
  "accent-background-lime": "#58CF04"
  "accent-background-cyan": "#00BDDE"
  "accent-background-lightBlue": "#00AEFF"
  "accent-background-violet": "#6541F2"
  "accent-background-purple": "#CB59FF"
  "accent-background-pink": "#F553DA"
  "accent-background-redOrange": "#FF9200"
  "line-normal-normal": "#70737C38"
  "line-normal-neutral": "#70737C29"  
  "line-normal-alternative": "#70737C14"
  "line-solid-normal": "#E1E2E4"
  "line-solid-neutral": "#EAEBEC"
  "line-solid-alternative": "#F4F4F5"
  "line-primary-normal": "#0066FF47"
  "line-primary-strong": "#0066FF6E"
  "line-status-negative-normal": "#FF42426E"
  "line-status-negative-strong": "#FF424285"
  "line-status-cautionary-normal": "#FF92006E"
  "line-status-positive-normal": "#00BF406E"
typography:
  "display1":
    fontSize: 3.5rem
    lineHeight: 4.5rem
    letterSpacing: -0.0319em
  "display2":
    fontSize: 2.5rem
    lineHeight: 3.25rem
    letterSpacing: -0.0282em
  "display3":
    fontSize: 2.25rem
    lineHeight: 3rem
    letterSpacing: -0.027em
  "title1":
    fontSize: 2rem
    lineHeight: 2.75rem
    letterSpacing: -0.0253em
  "title2":
    fontSize: 1.75rem
    lineHeight: 2.375rem
    letterSpacing: -0.0236em
  "title3":
    fontSize: 1.5rem
    lineHeight: 2rem
    letterSpacing: -0.023em
  "heading1":
    fontSize: 1.375rem
    lineHeight: 1.875rem
    letterSpacing: -0.0194em
  "heading2":
    fontSize: 1.25rem
    lineHeight: 1.75rem
    letterSpacing: -0.012em
  "headline1":
    fontSize: 1.125rem
    lineHeight: 1.625rem
    letterSpacing: -0.002em
  "headline2":
    fontSize: 1.0625rem
    lineHeight: 1.5rem
    letterSpacing: 0em
  "body1":
    fontSize: 1rem
    lineHeight: 1.5rem
    letterSpacing: 0.0057em
  "body1-reading":
    fontSize: 1rem
    lineHeight: 1.625rem
    letterSpacing: 0.0057em
  "body2":
    fontSize: 0.9375rem
    lineHeight: 1.375rem
    letterSpacing: 0.0096em
  "body2-reading":
    fontSize: 0.9375rem
    lineHeight: 1.5rem
    letterSpacing: 0.0096em
  "label1":
    fontSize: 0.875rem
    lineHeight: 1.25rem
    letterSpacing: 0.0145em
  "label1-reading":
    fontSize: 0.875rem
    lineHeight: 1.375rem
    letterSpacing: 0.0145em
  "label2":
    fontSize: 0.8125rem
    lineHeight: 1.125rem
    letterSpacing: 0.0194em
  "caption1":
    fontSize: 0.75rem
    lineHeight: 1rem
    letterSpacing: 0.0252em
  "caption2":
    fontSize: 0.6875rem
    lineHeight: 0.875rem
    letterSpacing: 0.0311em
rounded:
  "3": 3px
  "5": 5px
  "6": 6px
  "8": 8px
  "10": 10px
  "12": 12px
  "14": 14px
  "16": 16px
  "24": 24px
  "75": 75px
  "100": 100px
  "999": 999px
  "1000": 1000px
  "9999": 9999px
  "10000": 10000px
  "none": 0px
spacing:
  "0": 0px
  "2": 2px
  "4": 4px
  "6": 6px
  "8": 8px
  "10": 10px
  "12": 12px
  "14": 14px
  "16": 16px
  "20": 20px
  "24": 24px
  "32": 32px
  "40": 40px
  "48": 48px
  "56": 56px
  "64": 64px
  "72": 72px
  "80": 80px
  "0.5": 0.5px
---

## Overview

Montage의 시맨틱 색상, 타이포그래피, 간격, 모서리 토큰을 Google Stitch가 사용할 수 있도록 정리한 디자인 기준이다. YAML의 값이 구현 시 사용하는 기준값이며, 본문은 각 토큰의 적용 맥락을 설명한다.

## Colors

YAML에는 시맨틱 색상 토큰의 라이트 테마 값만 포함한다. 다크 테마는 코드에서 처리한다.

- **primary** (`#FEECFB`): Google Stitch의 기본 키 컬러로 사용하는 연한 핑크 계열 색상.
- **static-white** (`#ffffff`): 테마 전환과 무관하게 고정 흰색이 필요한 요소에 사용.
- **static-black** (`#000000`): 테마 전환과 무관하게 고정 검은색이 필요한 요소에 사용.
- **label-normal** (`#171719`): normal 위계의 텍스트와 아이콘 전경에 사용.
- **label-strong** (`#000000`): strong 위계의 텍스트와 아이콘 전경에 사용.
- **label-neutral** (`#2E2F33E0`): neutral 위계의 텍스트와 아이콘 전경에 사용.
- **label-alternative** (`#37383C9C`): alternative 위계의 텍스트와 아이콘 전경에 사용.
- **label-assistive** (`#37383C47`): assistive 위계의 텍스트와 아이콘 전경에 사용.
- **label-disable** (`#37383C29`): disable 위계의 텍스트와 아이콘 전경에 사용.
- **status-positive** (`#00BF40`): positive 상태를 나타내는 전경에 사용.
- **status-cautionary** (`#FF9200`): cautionary 상태를 나타내는 전경에 사용.
- **status-negative** (`#FF4242`): negative 상태를 나타내는 전경에 사용.
- **inverse-label** (`#F7F7F8`): 반전 환경의 label 색상에 사용.
- **inverse-primary** (`#3385FF`): 반전 환경의 primary 색상에 사용.
- **inverse-background** (`#1B1C1E`): 반전 환경의 background 색상에 사용.
- **interaction-inactive** (`#989BA2`): inactive 인터랙션 상태에 사용.
- **interaction-disable** (`#F4F4F5`): disable 인터랙션 상태에 사용.
- **primary-normal** (`#0066FF`): 브랜드 주요 표면의 normal 단계에 사용.
- **primary-strong** (`#005EEB`): 브랜드 주요 표면의 strong 단계에 사용.
- **primary-heavy** (`#0054D1`): 브랜드 주요 표면의 heavy 단계에 사용.
- **fill-normal** (`#70737C14`): normal 단계의 중립 채움 표면에 사용.
- **fill-strong** (`#70737C29`): strong 단계의 중립 채움 표면에 사용.
- **fill-alternative** (`#70737C0D`): alternative 단계의 중립 채움 표면에 사용.
- **material-dimmer** (`#17171985`): dimmer 특수 시각 효과에 사용.
- **background-normal-normal** (`#ffffff`): normal normal 역할의 배경 또는 표면에 사용.
- **background-normal-alternative** (`#F7F7F8`): normal alternative 역할의 배경 또는 표면에 사용.
- **background-elevated-normal** (`#ffffff`): elevated normal 역할의 배경 또는 표면에 사용.
- **background-elevated-alternative** (`#F7F7F8`): elevated alternative 역할의 배경 또는 표면에 사용.
- **background-transparent-normal** (`#ffffff14`): transparent normal 역할의 배경 또는 표면에 사용.
- **background-transparent-alternative** (`#ffffff47`): transparent alternative 역할의 배경 또는 표면에 사용.
- **background-status-negative** (`#FF424214`): status negative 역할의 배경 또는 표면에 사용.
- **background-status-cautionary** (`#FF920014`): status cautionary 역할의 배경 또는 표면에 사용.
- **background-status-positive** (`#00BF4014`): status positive 역할의 배경 또는 표면에 사용.
- **accent-foreground-lime** (`#429E00`): lime 계열 전경 강조색에 사용.
- **accent-foreground-cyan** (`#0098B2`): cyan 계열 전경 강조색에 사용.
- **accent-foreground-lightBlue** (`#008DCF`): lightBlue 계열 전경 강조색에 사용.
- **accent-foreground-violet** (`#5B37ED`): violet 계열 전경 강조색에 사용.
- **accent-foreground-purple** (`#AD36E3`): purple 계열 전경 강조색에 사용.
- **accent-foreground-pink** (`#E846CD`): pink 계열 전경 강조색에 사용.
- **accent-foreground-red** (`#E52222`): red 계열 전경 강조색에 사용.
- **accent-foreground-redOrange** (`#FF9200`): redOrange 계열 전경 강조색에 사용.
- **accent-foreground-orange** (`#FF9200`): orange 계열 전경 강조색에 사용.
- **accent-foreground-green** (`#00BF40`): green 계열 전경 강조색에 사용.
- **accent-foreground-blue** (`#0066FF`): blue 계열 전경 강조색에 사용.
- **accent-background-lime** (`#58CF04`): lime 계열 배경 강조색에 사용.
- **accent-background-cyan** (`#00BDDE`): cyan 계열 배경 강조색에 사용.
- **accent-background-lightBlue** (`#00AEFF`): lightBlue 계열 배경 강조색에 사용.
- **accent-background-violet** (`#6541F2`): violet 계열 배경 강조색에 사용.
- **accent-background-purple** (`#CB59FF`): purple 계열 배경 강조색에 사용.
- **accent-background-pink** (`#F553DA`): pink 계열 배경 강조색에 사용.
- **accent-background-redOrange** (`#FF9200`): redOrange 계열 배경 강조색에 사용.
- **line-normal-normal** (`#70737C38`): normal normal 역할의 선과 테두리에 사용.
- **line-normal-neutral** (`#70737C29`): normal neutral 역할의 선과 테두리에 사용.
- **line-normal-alternative** (`#70737C14`): normal alternative 역할의 선과 테두리에 사용.
- **line-solid-normal** (`#E1E2E4`): solid normal 역할의 선과 테두리에 사용.
- **line-solid-neutral** (`#EAEBEC`): solid neutral 역할의 선과 테두리에 사용.
- **line-solid-alternative** (`#F4F4F5`): solid alternative 역할의 선과 테두리에 사용.
- **line-primary-normal** (`#0066FF47`): primary normal 역할의 선과 테두리에 사용.
- **line-primary-strong** (`#0066FF6E`): primary strong 역할의 선과 테두리에 사용.
- **line-status-negative-normal** (`#FF42426E`): status negative normal 역할의 선과 테두리에 사용.
- **line-status-negative-strong** (`#FF424285`): status negative strong 역할의 선과 테두리에 사용.
- **line-status-cautionary-normal** (`#FF92006E`): status cautionary normal 역할의 선과 테두리에 사용.
- **line-status-positive-normal** (`#00BF406E`): status positive normal 역할의 선과 테두리에 사용.

## Typography

각 타입 토큰은 원본의 글자 크기, 행간, 자간을 그대로 사용한다.

- **display1:** font-size `3.5rem`, line-height `4.5rem`, letter-spacing `-0.0319em`.
- **display2:** font-size `2.5rem`, line-height `3.25rem`, letter-spacing `-0.0282em`.
- **display3:** font-size `2.25rem`, line-height `3rem`, letter-spacing `-0.027em`.
- **title1:** font-size `2rem`, line-height `2.75rem`, letter-spacing `-0.0253em`.
- **title2:** font-size `1.75rem`, line-height `2.375rem`, letter-spacing `-0.0236em`.
- **title3:** font-size `1.5rem`, line-height `2rem`, letter-spacing `-0.023em`.
- **heading1:** font-size `1.375rem`, line-height `1.875rem`, letter-spacing `-0.0194em`.
- **heading2:** font-size `1.25rem`, line-height `1.75rem`, letter-spacing `-0.012em`.
- **headline1:** font-size `1.125rem`, line-height `1.625rem`, letter-spacing `-0.002em`.
- **headline2:** font-size `1.0625rem`, line-height `1.5rem`, letter-spacing `0em`.
- **body1:** font-size `1rem`, line-height `1.5rem`, letter-spacing `0.0057em`.
- **body1-reading:** font-size `1rem`, line-height `1.625rem`, letter-spacing `0.0057em`.
- **body2:** font-size `0.9375rem`, line-height `1.375rem`, letter-spacing `0.0096em`.
- **body2-reading:** font-size `0.9375rem`, line-height `1.5rem`, letter-spacing `0.0096em`.
- **label1:** font-size `0.875rem`, line-height `1.25rem`, letter-spacing `0.0145em`.
- **label1-reading:** font-size `0.875rem`, line-height `1.375rem`, letter-spacing `0.0145em`.
- **label2:** font-size `0.8125rem`, line-height `1.125rem`, letter-spacing `0.0194em`.
- **caption1:** font-size `0.75rem`, line-height `1rem`, letter-spacing `0.0252em`.
- **caption2:** font-size `0.6875rem`, line-height `0.875rem`, letter-spacing `0.0311em`.

## Layout

레이아웃의 여백과 요소 사이 간격은 아래 spacing 토큰만 사용한다.

- **0:** `0px`
- **2:** `2px`
- **4:** `4px`
- **6:** `6px`
- **8:** `8px`
- **10:** `10px`
- **12:** `12px`
- **14:** `14px`
- **16:** `16px`
- **20:** `20px`
- **24:** `24px`
- **32:** `32px`
- **40:** `40px`
- **48:** `48px`
- **56:** `56px`
- **64:** `64px`
- **72:** `72px`
- **80:** `80px`
- **0.5:** `0.5px`

## Shapes

직사각형 요소의 모서리는 rounded 토큰을 사용한다. DESIGN.md의 Dimension 형식으로 표현할 수 없는 특수 모양도 아래 목록에 원본값을 보존한다.

- **3:** `3px`
- **5:** `5px`
- **6:** `6px`
- **8:** `8px`
- **10:** `10px`
- **12:** `12px`
- **14:** `14px`
- **16:** `16px`
- **24:** `24px`
- **75:** `75px`
- **100:** `100px`
- **999:** `999px`
- **1000:** `1000px`
- **9999:** `9999px`
- **10000:** `10000px`
- **none:** `0px`
- **top-32:** `32px 32px 0px 0px` — 특수 모양이므로 YAML rounded에서는 제외한다.
- **circle:** `50%` — 특수 모양이므로 YAML rounded에서는 제외한다.

## Components

- 컴포넌트의 텍스트, 아이콘, 배경, 표면, 선은 Colors 절의 usage에 맞는 시맨틱 토큰을 사용한다.
- 텍스트 스타일은 Typography 절의 토큰을 크기·행간·자간 세트로 적용한다.
- 컴포넌트 내부 및 컴포넌트 사이 여백은 Layout 절의 spacing 토큰을 사용한다.
- 버튼, 입력 필드, 카드, 배지, 오버레이의 모서리는 Shapes 절의 실제 사용값을 따른다.

## Do's and Don'ts

### Do's

- 의미와 상태에 맞는 시맨틱 색상 토큰을 선택한다.
- 타이포그래피의 크기, 행간, 자간을 하나의 세트로 유지한다.

### Don'ts

- 토큰에 없는 색, 간격, 모서리 값을 새로 만들지 않는다.
- Atomic 원시 팔레트를 컴포넌트 의미 색상 대신 직접 사용하지 않는다.
