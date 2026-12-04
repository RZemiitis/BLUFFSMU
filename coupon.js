(() => {
  const button = document.getElementById('copy-code');
  const code = document.getElementById('coupon-code');
  const status = document.getElementById('copy-status');
  if (!button || !code || !status) return;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      status.textContent = 'Kods nokopēts!';
    } catch (error) {
      const range = document.createRange(); range.selectNodeContents(code);
      const selection = window.getSelection();
      if (selection) { selection.removeAllRanges(); selection.addRange(range); }
      status.textContent = 'Nokopē iezīmēto kodu manuāli.';
    }
  });
})();
