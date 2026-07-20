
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

// result declare function
function resultDeclare(count, dataframe) {
    if (count === dataframe[1]) {
        return `✅ ${dataframe[0]} pass the testcase`
    }
    else {
        return `❌ ${dataframe[0]} fail the testcase`
    }
}

// testing function all the testcases are written by AI
function main() {
    const TestStringArray = [
        // Basic valid cases
        ["", 0],
        ["()", 2],
        ["()()", 4],
        ["(())", 4],
        ["((()))", 6],
        ["(()())", 6],
        ["()(())", 6],
        ["(()(()))", 8],

        // Basic invalid cases
        ["(", 0],
        [")", 0],
        ["))", 0],
        ["((", 0],
        ["))))", 0],
        ["((((", 0],
        [")(", 0],

        // Valid substring at the beginning
        ["()(", 2],
        ["()(()", 2],
        ["()(((", 2],
        ["()())", 4],
        ["()())(", 4],

        // Valid substring at the end
        [")()", 2],
        ["))()", 2],
        [")()()", 4],
        ["(()()", 4],
        ["((()))()", 8],

        // Invalid characters in between valid substrings
        ["())(", 2],
        ["())()", 2],
        ["()())()", 4],
        [")()())", 4],
        [")()())()()", 4],
        ["()(()", 2],
        ["(()))", 4],

        // Unmatched opening parentheses
        ["(()", 2],
        ["((()", 2],
        ["(((()", 2],
        ["(()((", 2],
        ["()((()", 2],

        // Unmatched closing parentheses
        ["())", 2],
        ["))()", 2],
        ["()))", 2],
        ["(()))", 4],
        ["())())", 2],

        // Alternating patterns
        ["()()()", 6],
        ["()()()()", 8],
        [")()()(", 4],
        [")()()()", 6],
        ["(()())()", 8],
        ["()(()())", 8],

        // Complex cases
        ["(()())((()", 6],
        [")()())()()(", 4],
        ["((())())", 8],
        ["()((())", 4],
        ["((()())", 6],
        ["(()(()", 2],
        ["())(())", 4],
        [")((()))", 6],
        ["((()))(", 6],
        [")((()))()", 8],

        // Longest valid substring is in the middle
        ["((()))))", 6],
        ["(((())))", 8],
        ["(((())()))", 10],
        ["(((()))())", 10],

        // Multiple separate valid substrings
        ["()()(()", 4],
        ["(()())()", 8],
        ["()()((()", 4],
        [")()()())", 6],
        ["()())()()", 4]
    ];
    for (let i = 0; i < TestStringArray.length; i++) {
        let count = isValid(TestStringArray[i][0]);
        console.log(resultDeclare(count, TestStringArray[i]));
    }

}

// main function calling
main()