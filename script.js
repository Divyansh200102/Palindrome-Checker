function preprocess(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function checkPalindrome() {
  const input = document.getElementById('inputText').value;
  const cleaned = preprocess(input);
  const stepsDiv = document.getElementById('steps');
  const resultDiv = document.getElementById('result');

  stepsDiv.innerHTML = '';
  resultDiv.innerHTML = '';

  let isPalindrome = true;
  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    const comparison = `${cleaned[left]} == ${cleaned[right]} ➞ ${cleaned[left] === cleaned[right] ? '✅' : '❌'}`;
    const step = document.createElement('div');
    step.textContent = `Compare [${left}] '${cleaned[left]}' with [${right}] '${cleaned[right]}': ${comparison}`;
    stepsDiv.appendChild(step);

    if (cleaned[left] !== cleaned[right]) {
      isPalindrome = false;
    }

    left++;
    right--;
  }

  resultDiv.textContent = isPalindrome ? '✅ It is a palindrome!' : '❌ Not a palindrome.';
  resultDiv.className = isPalindrome ? 'result success' : 'result fail';
}
