function pali(testString) {
            const checkOne = testString.toLowerCase();
            const checkTwo = checkOne.split('').reverse().join('');
            if (checkOne === checkTwo) {
                return `${testString} is a palindrome`;
            } else {
                return `${testString} is not a palindrome`;
            }
        }

        document.getElementById('paliForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('testString').value;
            const result = pali(input);
            document.getElementById('result').textContent = result;
        });