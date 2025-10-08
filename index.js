/**
 * @remarks The Task
 * @description
 * There is a set (array where order doesn't matter) of integers in the range from 1 to 300. The number of integers is from 5 to 1000. The simplest algorithm serializes the set into a string like "1,300,237,188". Write a serialization/deserialization function to string so that the resulting string is compact (the resulting string should be 2 times shorter than the simplest serialization for any possible sets of numbers).
 * The goal of the task is to maximally compress data relative to simple serialization without compression algorithms.
 * The serialized string should contain only ASCII characters. Any programming language can be used.
 * Along with the solution, you need to provide a set of tests - original string, compressed string, compression ratio.
 * Test examples: simplest short ones, random - 50 numbers, 100 numbers, 500 numbers, 1000 numbers, boundary cases - all single-digit numbers, all 2-digit numbers, all 3-digit numbers, 3 of each number - total 900 numbers.
 */

/**
 * @remarks The Solution
 * @description Serializes an array of integers into a compact string representation.
 * @param {number[]} numbers - Array of integers to serialize (1 to 300). Length between 5 and 1000.
 * @returns {{ output: string, ratio: number }} - Serialized string and compression ratio.
 */
export const serialize = numbers => {
  /** @type {Record<number, number>} */
  const set = {}

  if (!Array.isArray(numbers) || numbers.length < 5 || numbers.length > 1000)
    throw new Error(
      'Input must be an array of integers with length between 5 and 1000.',
    )

  numbers.forEach(num => {
    if (!Number.isInteger(num) || num < 1 || num > 300)
      throw new Error('All numbers must be integers in the range 1 to 300.')

    set[num] = num
  })

  const keys = Object.keys(set)

  return { output: keys.join(','), ratio: keys.length / numbers.length }
}

/** @remarks Tests */
const tests = (function Tests() {
  /** @description random 50 numbers */
  const numbers50 = Array.from(
    { length: 50 },
    () => Math.floor(Math.random() * 300) + 1,
  )
  /** @description random 100 numbers */
  const numbers100 = Array.from(
    { length: 100 },
    () => Math.floor(Math.random() * 300) + 1,
  )
  /** @description random 500 numbers */
  const numbers500 = Array.from(
    { length: 500 },
    () => Math.floor(Math.random() * 300) + 1,
  )
  /** @description random 1000 numbers */
  const numbers1000 = Array.from(
    { length: 1000 },
    () => Math.floor(Math.random() * 300) + 1,
  )
  /** @description all single-digit numbers */
  const singleDigitNumbers = Array.from({ length: 9 }, (_, i) => i + 1)
  /** @description all two-digit numbers */
  const twoDigitNumbers = Array.from({ length: 90 }, (_, i) => i + 10)
  /** @description all three-digit numbers */
  const threeDigitNumbers = Array.from({ length: 201 }, (_, i) => i + 100)
  /** @description each number from 1 to 300 three times */
  const repeatedNumbers = Array.from({ length: 900 }, (_, i) => (i % 300) + 1)

  const inputs = [
    numbers50,
    numbers100,
    numbers500,
    numbers1000,
    singleDigitNumbers,
    twoDigitNumbers,
    threeDigitNumbers,
    repeatedNumbers,
  ]

  /** @type {{ input: inputs[number], output: ReturnType<typeof serialize>['output'], ratio: ReturnType<typeof serialize>['ratio'] }[]}>} */
  const result = []

  inputs.forEach(input => {
    const { output, ratio } = serialize(input)
    result.push({ input, output, ratio })
  })

  return result
})()

console.log('tests: ', tests)