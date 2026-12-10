const b=document.querySelector('#copy'),p=document.querySelector('#bib'),s=document.querySelector('#copystatus');
b.addEventListener('click',async()=>{const txt=p.textContent;try{if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(txt)}else{const range=document.createRange();range.selectNodeContents(p);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);if(!document.execCommand('copy'))throw Error();sel.removeAllRanges()}s.textContent='Copied.'}catch{const range=document.createRange();range.selectNodeContents(p);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);s.textContent='Citation selected. Use your copy shortcut.'}setTimeout(()=>s.textContent='',4000)});

(function configureArxivLink() {
  const link = document.getElementById("resource-arxiv");
  const raw = (window.VDKT_CONFIG?.arxivUrl || "").trim();
  if (!link || !raw) return;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || !["arxiv.org", "www.arxiv.org"].includes(url.hostname) || !/^\/(abs|pdf)\/[^/]+/.test(url.pathname)) return;
    link.href = url.href;
    link.title = "Read the preprint on arXiv";
    link.setAttribute("aria-label", "arXiv: read the preprint");
  } catch { /* Keep the title-search link for an incomplete URL. */ }
})();
