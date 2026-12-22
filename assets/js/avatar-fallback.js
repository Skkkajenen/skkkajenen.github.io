/* hide the avatar if it fails to load */
(function () {
  const avatar = document.querySelector('#avatar img');
  const hide = () => { avatar.style.display = 'none'; };

  avatar.addEventListener('error', hide);

  /* it may have failed before this script ran */
  if (avatar.complete && avatar.naturalWidth === 0) {
    hide();
  }
})();
