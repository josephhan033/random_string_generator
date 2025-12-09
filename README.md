# secgen - 보안 문자열 생성기

API-Key, 인증 토큰 등 보안 문자열을 생성하는 CLI 도구입니다.

## 설치

```bash
# 의존성 설치
pnpm install

# 전역 설치 (선택사항)
pnpm link --global
```

## 사용법

```bash
# 기본 사용 (32자 문자열 생성)
secgen generate

# 단축 명령어
secgen g

# 길이 지정
secgen g --length 64
secgen g -l 64

# 특수문자 포함
secgen g --special
secgen g -s

# 특정 문자 유형 제외
secgen g --no-uppercase    # 대문자 제외
secgen g --no-lowercase    # 소문자 제외
secgen g --no-numbers      # 숫자 제외

# 조합 예시
secgen g -l 16 --special                    # 16자, 특수문자 포함
secgen g --no-uppercase --no-numbers        # 소문자만 사용
secgen g -l 128 -s --no-lowercase           # 128자, 대문자+숫자+특수문자
```

## 옵션

| 옵션 | 단축 | 설명 | 기본값 |
|------|------|------|--------|
| `--length` | `-l` | 문자열 길이 | 32 |
| `--uppercase` | `-U` | 대문자 포함 | true |
| `--lowercase` | `-L` | 소문자 포함 | true |
| `--numbers` | `-n` | 숫자 포함 | true |
| `--special` | `-s` | 특수문자 포함 | false |
| `--no-uppercase` | | 대문자 제외 | |
| `--no-lowercase` | | 소문자 제외 | |
| `--no-numbers` | | 숫자 제외 | |

## 문자 집합

- **대문자**: `ABCDEFGHIJKLMNOPQRSTUVWXYZ`
- **소문자**: `abcdefghijklmnopqrstuvwxyz`
- **숫자**: `0123456789`
- **특수문자**: `!@#$%^&*()_+-=[]{}|<>?`

## 기타 명령어

```bash
# 도움말
secgen --help

# 버전 확인
secgen --version
```

## 기술 스택

- Node.js
- [Gluegun](https://github.com/infinitered/gluegun) - CLI 프레임워크
- crypto.getRandomValues() - 암호학적으로 안전한 난수 생성
