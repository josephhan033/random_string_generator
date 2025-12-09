module.exports = {
  name: 'secgen',
  description: '보안 문자열 생성기 - API 키, 인증 토큰 등을 생성합니다',
  run: async (toolbox) => {
    const { print } = toolbox

    print.info('보안 문자열 생성기 (secgen)')
    print.info('')
    print.info('사용법:')
    print.info('  secgen generate [옵션]')
    print.info('  secgen g [옵션]')
    print.info('')
    print.info('옵션:')
    print.info('  --length, -l <숫자>    문자열 길이 (기본값: 32)')
    print.info('  --uppercase, -U        대문자 포함 (기본값: true)')
    print.info('  --lowercase, -L        소문자 포함 (기본값: true)')
    print.info('  --numbers, -n          숫자 포함 (기본값: true)')
    print.info('  --special, -s          특수문자 포함 (기본값: false)')
    print.info('  --no-uppercase         대문자 제외')
    print.info('  --no-lowercase         소문자 제외')
    print.info('  --no-numbers           숫자 제외')
    print.info('')
    print.info('예시:')
    print.info('  secgen generate --length 64')
    print.info('  secgen g -l 16 --special')
    print.info('  secgen g --no-uppercase --no-numbers')
  }
}
