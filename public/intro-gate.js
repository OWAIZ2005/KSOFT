// Runs before the home page paints, so it does not flash before the ident starts.
(function () {
  var root = document.documentElement;
  try {
    var q = location.search;
    if (/[?&]intro(At)?=/.test(q) || sessionStorage.getItem('ksoft-intro-seen') !== '1') {
      root.classList.add('intro-pending');
      // If the ident never starts (blocked or failed script), show the page anyway.
      setTimeout(function () { root.classList.remove('intro-pending'); }, 4000);
    }
  } catch (e) { /* storage blocked: skip the cover */ }
})();
