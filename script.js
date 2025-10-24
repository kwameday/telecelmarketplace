
(function(){
  const panes = Array.from(document.querySelectorAll('.step-pane'));
  const progressDots = Array.from(document.querySelectorAll('#progress .dot'));
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const submitBtn = document.getElementById('submitBtn');
  const msg = document.getElementById('formMsg');
  let step = 1;

  function showStep(n){
    panes.forEach(p => p.style.display = (parseInt(p.dataset.step) === n) ? '' : 'none');
    progressDots.forEach((d,i) => d.classList.toggle('active', i < n));
    prevBtn.style.visibility = (n===1) ? 'hidden' : 'visible';
    nextBtn.style.display = (n===panes.length) ? 'none' : 'inline-block';
    submitBtn.style.display = (n===panes.length) ? 'inline-block' : 'none';
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  function validateStep(n){
    msg.textContent = '';
    const pane = panes.find(p => parseInt(p.dataset.step) === n);
    const inputs = Array.from(pane.querySelectorAll('input, select')).filter(el => el.hasAttribute('required'));
    for (const el of inputs){
      if(!el.value){
        el.focus(); msg.textContent = 'Please complete all required fields.'; return false;
      }
      if(el.id === 'confirmPassword'){
        const pw = document.getElementById('password').value;
        if(el.value !== pw){ el.focus(); msg.textContent = 'Passwords do not match.'; return false; }
      }
      if(el.id === 'phone'){
        const re = /^\+233\d{9}$/; // Ghana pattern
        if(!re.test(el.value.replace(/\s+/g,''))){ el.focus(); msg.textContent = 'Use Ghana format +233XXXXXXXXX'; return false; }
      }
      if(el.type === 'file' && el.files[0]){
        const okExt = ['image/jpeg','image/png','application/pdf'];
        if(!okExt.includes(el.files[0].type)){ msg.textContent = 'Files must be JPG, PNG or PDF.'; return false; }
        if(el.files[0].size > 5*1024*1024){ msg.textContent = 'File size must be ≤ 5MB.'; return false; }
      }
    }
    return true;
  }

  nextBtn.addEventListener('click', () => {
    if(validateStep(step)){ step++; showStep(step); }
  });
  prevBtn.addEventListener('click', () => { step--; showStep(step); });
  window.validateFinal = () => validateStep(step);

  showStep(step);
})();
