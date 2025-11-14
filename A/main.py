"""
A. Mystic Waves

Purpose
- For each test case, compute the sum of the alternating sequence
  x, -x, x, -x, ... for n terms (starting with +x).

Input (from stdin)
- t: integer, number of test cases
- t lines follow, each with two space-separated integers: x n

Output (to stdout)
- t lines, each containing a single integer — the sum for the corresponding test.

Behavioral notes (as implemented)
- The result depends solely on the parity of n:
  - even n -> 0 (pairwise cancellation)
  - odd n  -> x (one extra +x remains)
- n == 0 yields 0.
- No input validation or overflow checks are performed; input is assumed well-formed.
"""

import sys


def total_energy(x: int, n: int) -> int:
    """Return the sum of x, -x, x, -x, ... over n terms.

    Implementation details
    - Even n: terms can be grouped into (+x) + (-x) pairs that cancel to 0.
    - Odd n: one additional +x remains, so the total is x.

    Edge cases (by current logic)
    - n == 0 -> 0
    - Negative n is not validated; result is derived solely from parity.
    """
    # Even n: pairwise cancellation to zero
    if n % 2 == 0:
        return 0
    # Odd n: one extra +x remains
    return x


def main() -> None:
    """Parse input, compute answers per test case, and write results.

    Reads the entire stdin, interprets it according to the described input
    format, computes each test case via total_energy, and prints one line per
    result. Assumes well-formed input; minimal early-exit if stdin is empty.
    """
    # Read all tokens once; avoids per-line overhead and simplifies parsing.
    data = sys.stdin.read().strip().split()
    if not data:
        return

    t = int(data[0])
    idx = 1

    outputs = []
    for _ in range(t):
        x = int(data[idx])
        n = int(data[idx + 1])
        idx += 2

        ans = total_energy(x, n)
        outputs.append(str(ans))

    sys.stdout.write("\n".join(outputs))


if __name__ == "__main__":
    main()
