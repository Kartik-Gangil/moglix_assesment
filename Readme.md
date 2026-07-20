# Moglix Assessment

## Problem
Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) parentheses substring.

### Examples
- Input: `s = "(()"`
  - Output: `2`
  - Explanation: The longest valid parentheses substring is `"()"`.
- Input: `s = ")()())"`
  - Output: `4`
  - Explanation: The longest valid parentheses substring is `"()()"`.
- Input: `s = ""`
  - Output: `0`

### Constraints
- `0 <= s.length <= 3 * 10^4`
- `s[i]` is `'('` or `')'`

## Solution
```javascript
function isValid(TestString) {
    // after trying brute force , two pointer approach and other approach i came up with this approach
    // I use Stack to get the longest valid (well-formed) parentheses substring.
    let Stack = [-1];
    let count = 0;
    if (TestString.length === 0) {
        return 0;
    }

    for (let i = 0; i < TestString.length; i++) {
        if (TestString[i] === "(") {
            Stack.push(i);
        }
        else {
            Stack.pop();
            if (Stack.length === 0) {
                Stack.push(i);
            }
            else {
                count = Math.max(count, i - Stack[Stack.length - 1])
            }
        }
    }

    return count;
}
```

This solution uses a stack to track the last unmatched index and computes the longest valid substring length in one pass.