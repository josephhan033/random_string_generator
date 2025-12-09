const crypto = require('crypto')

const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  special: '!@#$%^&*()_+-=[]{}|<>?'
}

function createRandomString(length, charSet) {
  let result = ''
  const randomArray = new Uint8Array(length)
  crypto.getRandomValues(randomArray)
  randomArray.forEach((number) => {
    result += charSet[number % charSet.length]
  })
  return result
}

module.exports = {
  name: 'generate',
  alias: ['g'],
  description: '보안 문자열을 생성합니다',
  run: async (toolbox) => {
    const { print, parameters } = toolbox

    const length = parameters.options.length || parameters.options.l || 32
    const useUppercase = parameters.options.uppercase !== false && parameters.options.U !== false
    const useLowercase = parameters.options.lowercase !== false && parameters.options.L !== false
    const useNumbers = parameters.options.numbers !== false && parameters.options.n !== false
    const useSpecial = parameters.options.special || parameters.options.s || false

    let charSet = ''
    if (useUppercase) charSet += CHAR_SETS.uppercase
    if (useLowercase) charSet += CHAR_SETS.lowercase
    if (useNumbers) charSet += CHAR_SETS.numbers
    if (useSpecial) charSet += CHAR_SETS.special

    if (charSet.length === 0) {
      print.error('최소 하나의 문자 유형을 선택해야 합니다.')
      return
    }

    const result = createRandomString(length, charSet)
    print.success(result)
  }
}
