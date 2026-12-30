/**
 * A Dynamic Programming based solution for calculating Longest Bitonic Subsequence
 * https://en.wikipedia.org/wiki/Longest_increasing_subsequence#Longest_bitonic_subsequence
 *
 * A bitonic subsequence is a subsequence that first strictly increases and then
 * strictly decreases. Either part may be empty, so a strictly increasing or a
 * strictly decreasing subsequence is also bitonic.
 */

// Return the length of the Longest Bitonic Subsequence, given array x
function longestBitonicSubsequence(x) {
  const length = x.length;
  if (length === 0) {
    return 0;
  }

  // increasing[i] is the length of the longest strictly increasing
  // subsequence of x[0..i] that ends at index i.
  const increasing = Array(length).fill(1);
  for (let i = 0; i < length; i++) {
    for (let j = 0; j < i; j++) {
      if (x[i] > x[j]) {
        increasing[i] = Math.max(increasing[i], 1 + increasing[j]);
      }
    }
  }

  // decreasing[i] is the length of the longest strictly decreasing
  // subsequence of x[i..n-1] that starts at index i.
  const decreasing = Array(length).fill(1);
  for (let i = length - 1; i >= 0; i--) {
    for (let j = i + 1; j < length; j++) {
      if (x[i] > x[j]) {
        decreasing[i] = Math.max(decreasing[i], 1 + decreasing[j]);
      }
    }
  }

  // Index i is the peak of the bitonic subsequence. It is counted in both
  // arrays, so it must be subtracted once.
  let result = 1;
  for (let i = 0; i < length; i++) {
    result = Math.max(result, increasing[i] + decreasing[i] - 1);
  }

  return result;
}

export { longestBitonicSubsequence };
