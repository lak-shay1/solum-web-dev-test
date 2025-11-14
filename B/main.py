"""
B. CargoCraft Fleet

For each test case:
- Given n (total propulsion units),
- Type A craft: 4 units
- Type B craft: 6 units

We must print:
- min_crafts max_crafts
OR -1 if impossible.

Observations:
- Any combination of 4 and 6 is even.
- So if n is odd or n < 4 => impossible.

Max crafts:
- Use as many 4-unit crafts as possible.
- max_crafts = n // 4

Min crafts:
- Use as many 6-unit crafts as possible (to minimize count).

Let N = n / 2, and interpret:
- 4 units -> 2
- 6 units -> 3

Then solve 2a + 3b = N with non-negative integers, minimizing a + b.

It turns out:
- If N % 3 == 0:    min_crafts = N // 3
- Else:             min_crafts = N // 3 + 1
"""

import sys
from typing import Optional, Tuple


def crafts_range(n: int) -> Optional[Tuple[int, int]]:
    # Impossible if n is odd or too small
    if n % 2 == 1 or n < 4:
        return None

    # Max: as many 4-unit crafts as possible
    max_crafts = n // 4

    # Min: based on the transformed equation 2a + 3b = N
    N = n // 2
    if N % 3 == 0:
        min_crafts = N // 3
    else:
        min_crafts = N // 3 + 1

    return min_crafts, max_crafts


def main() -> None:
    data = sys.stdin.read().strip().split()
    if not data:
        return

    t = int(data[0])
    idx = 1

    out_lines = []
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
