/* Callback requests remain on the device until the visitor sends the email. */
(function () {
  'use strict';
  const recipient = 'info.lumitalispflegedienst@gmail.com';
  const periods = { flexibel: 'Keine Präferenz', vormittags: 'Vormittags', nachmittags: 'Nachmittags' };

  function prepareCallbackRequest(values) {
    const name = String(values.name || '').replace(/[\r\n]/g, ' ').trim().slice(0, 80);
    const phone = String(values.phone || '').trim();
    const time = String(values.time || 'flexibel');
    if (phone.length > 40 || /[\r\n]/.test(phone) || !/^[+()0-9 \u00a0./-]+$/.test(phone) || phone.replace(/\D/g, '').length < 6) {
      const error = new Error('Bitte geben Sie eine Telefonnummer mit Vorwahl ein.');
      error.field = 'phone';
      throw error;
    }
    if (!Object.prototype.hasOwnProperty.call(periods, time)) {
      const error = new Error('Bitte wählen Sie einen Rückrufzeitraum aus der Liste.');
      error.field = 'time';
      throw error;
    }
    const lines = ['Guten Tag,', '', 'bitte rufen Sie mich zurück.', ''];
    if (name) lines.push('Name: ' + name);
    lines.push('Telefonnummer: ' + phone, 'Gewünschter Zeitraum: ' + periods[time], '', 'Vielen Dank.');
    const body = lines.join('\n');
    return {
      body: body,
      href: 'mailto:' + recipient + '?subject=' + encodeURIComponent('Bitte um Rückruf') + '&body=' + encodeURIComponent(body)
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { prepareCallbackRequest };
  if (typeof document === 'undefined') return;

  const dialog = document.querySelector('#callback-dialog');
  const form = document.querySelector('#callback-form');
  const status = document.querySelector('#callback-status');
  const title = document.querySelector('#callback-title');
  if (!dialog || !form || !status || typeof dialog.showModal !== 'function') return;
  let opener = null;

  document.querySelectorAll('[data-open-callback]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      opener = link;
      if (!dialog.open) dialog.showModal();
      if (title) title.focus();
      document.body.classList.add('callback-open');
    });
  });
  dialog.querySelector('[data-close-callback]').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', function () {
    document.body.classList.remove('callback-open');
    form.reset();
    form.elements.namedItem('phone').setCustomValidity('');
    form.elements.namedItem('time').setCustomValidity('');
    status.hidden = true;
    status.textContent = '';
    if (opener) opener.focus();
  });
  ['phone', 'time'].forEach(function (name) {
    form.elements.namedItem(name).addEventListener('input', function (event) { event.target.setCustomValidity(''); });
  });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    let request;
    try {
      request = prepareCallbackRequest({
        name: form.elements.namedItem('name').value,
        phone: form.elements.namedItem('phone').value,
        time: form.elements.namedItem('time').value
      });
    } catch (error) {
      const field = form.elements.namedItem(error.field || 'phone');
      field.setCustomValidity(error.message);
      field.reportValidity();
      return;
    }
    status.hidden = false;
    status.textContent = 'Der E-Mail-Entwurf ist vorbereitet. Bitte senden Sie ihn in Ihrer E-Mail-App ab. Falls sich keine App öffnet, erreichen Sie uns telefonisch unter 089 52071410.';
    window.location.assign(request.href);
  });
}());
