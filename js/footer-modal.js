/* Footer bank-details modal.
   Uses event delegation on document, so it works even though the footer
   is injected into the page after load by component-loader.js. */
document.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-bank-open]');
    if (openBtn) {
        var dlg = document.getElementById('bank-dialog');
        if (dlg && !dlg.open) dlg.showModal();
        return;
    }

    var closeBtn = e.target.closest('[data-modal-close]');
    if (closeBtn) {
        closeBtn.closest('dialog').close();
        return;
    }

    var copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(copyBtn.dataset.copy).then(function () {
            copyBtn.textContent = 'Copied';
            setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1500);
        }).catch(function () {});
        return;
    }

    // Click on the dark backdrop (outside the dialog box) closes it.
    // Esc is handled natively by <dialog>.
    if (e.target.matches('dialog.footer-modal')) {
        var r = e.target.getBoundingClientRect();
        var outside = e.clientX < r.left || e.clientX > r.right ||
                      e.clientY < r.top || e.clientY > r.bottom;
        if (outside) e.target.close();
    }
});
