/**
 * Повертає користувачів віком 18 років і старше.
 * @param {Array<{ age: number }>} usersArray
 * @returns {Array<{ age: number }>}
 */
export function filterAdults(usersArray) {
  return usersArray.filter((user) => user.age >= 18);
}
