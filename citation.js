(() => {
  const button = document.getElementById('copy-citation');
  const label = document.getElementById('copy-label');
  const field = document.getElementById('citation');
  const status = document.getElementById('copy-status');
  const original = label.textContent;
  let reset;

  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(field.value);
    } catch {
      field.hidden = false;
      field.focus();
      field.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { /* Manual copy below. */ }
      if (!copied) {
        label.textContent = original;
        status.textContent = 'Select Copy from the text menu, or press Ctrl+C (⌘C on Mac).';
        return;
      }
      button.focus({preventScroll: true});
    }

    field.hidden = true;
    status.textContent = 'Citation copied.';
    label.textContent = 'Copied!';
    reset = setTimeout(() => {
      label.textContent = original;
      status.textContent = '';
    }, 2400);
  });

  // With scripts disabled the plain text and BibTeX remain available.
  field.hidden = true;
  button.hidden = false;
})();
