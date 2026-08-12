/**
 Do not return anything, modify nums1 in-place instead.
 */
function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  if (n == 0) return;

  const total = m + n;
  let l = 0;
  let p = 0;

  while ((l < m || p < n) && m < total) {
    console.log({ nums1, m, l, nums2, n, p });

    const n1 = nums1[l];
    const n2 = nums2[p];

    if (n1 <= n2) {
      if (l >= m) {
        for (let i = 0; i < total - m; i++) {
          nums1[l + i] = nums2[p + i];
        }
        break;
      } else {
        l++;
        continue;
      }
    } else {
      for (let i = m - 1; l <= i; i--) {
        nums1[i + 1] = nums1[i];
      }

      nums1[l] = n2;
      l++;
      p++;
      m++;
    }
  }
}

const testCases = [
  {
    nums1: [1, 2, 3, 0, 0, 0],
    m: 3,
    nums2: [2, 5, 6],
    n: 3,
    result: [1, 2, 2, 3, 5, 6],
  },
  { nums1: [1], m: 1, nums2: [], n: 0, result: [1] },
  { nums1: [0], m: 0, nums2: [1], n: 1, result: [1] },
  { nums1: [2,0], m: 1, nums2: [1], n: 1, result: [1,2] }
];

function test({ nums1, m, nums2, n, result }: (typeof testCases)[number]) {
  const total = m + n;
  merge(nums1, m, nums2, n);
  console.log({ result, nums1 });

  for (let i = 0; i < total; i++) {
    if (result[i] !== nums1[i]) return false;
  }
  return true;
}

function main() {
  testCases.forEach((o) => {
    console.log(test(o) ? "Odpowiedz poprawna" : "Odpowiedz niepoprawna");
  });
}

main();
