"""
B. CargoCraft Fleet

Problem
- Given total propulsion units n per test case and two craft types requiring 4 and 6 units, output the minimum and maximum number of crafts that can be built, or -1 if no combination is possible.

Feasibility
- Since both 4 and 6 are even, any linear combination is even. Therefore, n must be even and at least 4 to be achievable.

Extremes
- Maximum crafts: prioritize 4-unit crafts to maximize count → max_crafts = n // 4.
- Minimum crafts: prioritize 6-unit crafts. Let N = n / 2 and rewrite 4→2 and 6→3 to get 2a + 3b = N; minimizing a + b yields min_crafts = ceil(N / 3), i.e., N // 3 if N % 3 == 0 else N // 3 + 1.

Data structures
- Returns Optional[Tuple[int, int]] where the tuple packs (min_crafts, max_crafts).
- Accumulates output lines in a list before a single write for efficient I/O.
"""

import sys
from typing import Optional, Tuple


def crafts_range(n: int) -> Optional[Tuple[int, int]]:
    """Compute (min_crafts, max_crafts) for total units n, or None if infeasible.

    Contract
    - Input: n >= 0 total propulsion units (no validation beyond feasibility checks).
    - Output: (min_crafts, max_crafts) or None when n is odd or n < 4.

    Method
    - Feasibility: combinations of 4 and 6 are even; the minimum positive even total is 4.
    - max_crafts: maximize count by using as many 4-unit crafts as possible.
    - min_crafts: minimize count via the transformed equation 2a + 3b = N with N = n/2, yielding ceil(N/3).
    """
    # Infeasible when n is odd (sum of evens cannot be odd) or below the smallest craft (4).
    if n % 2 == 1 or n < 4:
        return None

    # Max: as many 4-unit crafts as possible (maximize craft count per unit budget)
    max_crafts = n // 4

    # Min: transform 4→2 and 6→3 by dividing by 2 to solve 2a + 3b = N
    N = n // 2
    if N % 3 == 0:
        min_crafts = N // 3
    else:
        min_crafts = N // 3 + 1

    return min_crafts, max_crafts


def main() -> None:
    """Parse stdin, compute per-test answers via crafts_range, and write results.

    The input is tokenized for simple, allocation-light parsing. Outputs are
    buffered in a list and written once to reduce I/O calls.
    """
    data = sys.stdin.read().strip().split()
    if not data:
        return

    t = int(data[0])
    idx = 1

    out_lines = []  # Collect results for a single write at the end
    for _ in range(t):
        n = int(data[idx])
        idx += 1

        result = crafts_range(n)
        if result is None:
            out_lines.append("-1")
        else:
            mn, mx = result
            out_lines.append(f"{mn} {mx}")

    sys.stdout.write("\n".join(out_lines))


if __name__ == "__main__":
    main()
