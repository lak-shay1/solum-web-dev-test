"""
A. Mystic Waves

Reads:
- t: number of test cases
- then t lines, each with: x n

For each test case, prints the sum of the sequence:
x, -x, x, -x, ... (n terms, starting with x)
"""

import sys


def total_energy(x: int, n: int) -> int:
    # If n is even, positives and negatives cancel
    if n % 2 == 0:
        return 0
    # If n is odd, there is one extra +x
    return x


def main() -> None:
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
