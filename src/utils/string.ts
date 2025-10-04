/**
 * Generates a random string of provided length
 * @param length length of string to be generated
 * @returns random string
 */
export function randomStr(length = 8) {
  var allowedCharacters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array(length)
    .join()
    .split(',')
    .map(() => allowedCharacters.charAt(Math.floor(Math.random() * allowedCharacters.length)))
    .join('');
}
