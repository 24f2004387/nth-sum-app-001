document.getElementById('calculate-btn').addEventListener('click', function() {
    const n = parseInt(document.getElementById('number-input').value);
    const totalSum = (n * (n + 1)) / 2;
    document.getElementById('total-sum').textContent = totalSum;
});