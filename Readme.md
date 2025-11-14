# Solum Web Developer Technical Test

This repository contains solutions for the Web Developer Technical Test provided by Solum Clinic.
The test consists of three independent tasks: two algorithmic programming questions (A and B) and one frontend development task (C).
Each task is contained within its own folder and can be run independently.

---

## Folder Structure

```
solum-web-dev-test/
│
├── A/        # Task A: Mystic Waves (Python)
├── B/        # Task B: CargoCraft Fleet (Python)
├── C/        # Task C: Frontend Login Page (React + Vite)
│
├── README.md
└── .gitignore
```

---

# Task A — Mystic Waves (Python)

### Description

Task A processes multiple test cases where each case defines two integers.
Based on the rules provided in the assessment document, the program determines specific wave characteristics such as peaks, valleys, and related values.

### How to Run

From the root directory:

```
cd A
python main.py < input.txt
```

You may also run:

```
python main.py
```

and then enter input manually.

### Example Input

```
3
1 4
2 5
3 3
```

### Example Output

```
0
2
3
```

---

# Task B — CargoCraft Fleet (Python)

### Description

Task B handles a series of container operations and applies transformation rules defined in the problem statement.
The program updates internal state across operations and prints results according to the required format.

### How to Run

```
cd B
python main.py < input.txt
```

### Example Input

```
7
24
998244353998244352
```

### Example Output

```
1 1
-1
4 6
166374058999707392 249561088499561088
```

---

# Task C — Frontend Login Page (React + Vite)

### Description

Task C implements a responsive, client-side login page using React and Vite.
The form includes detailed validation rules:

- Email must not be empty
- Email must belong to the predefined list of valid users
- Password must:

  - Be 8 to 16 characters long
  - Contain at least one uppercase letter
  - Contain at least one lowercase letter
  - Contain at least one digit
  - Contain at least one symbol

When the user logs in successfully, a confirmation screen is displayed.
Invalid inputs result in clear, specific error messages.

### How to Run

```
cd C
npm install
npm run dev
```

Open the application in a browser:

```
http://localhost:5173/
```

---

# Notes

- Each task is self-contained and does not require any external dependencies beyond Python 3 and Node.js.
- Code is written with emphasis on clarity, maintainability, and correctness.
- The `.gitignore` file excludes Python caches, Node modules, build files, and environment files.

---
