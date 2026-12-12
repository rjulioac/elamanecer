
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var opened = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // CONFIGURACIÓN: coloca aquí el correo o teléfono oficial del negocio.
  // Ejemplo correo: var CONTACT_EMAIL = 'reservas@tudominio.com';
  // Ejemplo WhatsApp: var WHATSAPP_NUMBER = '519XXXXXXXX';
  var CONTACT_EMAIL = '';
  var WHATSAPP_NUMBER = '';

  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var message = [
        'Consulta desde la página web',
        'Nombre: ' + data.get('nombre'),
        'Correo: ' + data.get('correo'),
        'Evento: ' + data.get('tipo'),
        'Fecha tentativa: ' + (data.get('fecha') || 'Por definir'),
        'Detalle: ' + data.get('mensaje')
      ].join('\n');
      if (WHATSAPP_NUMBER) {
        window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
      } else if (CONTACT_EMAIL) {
        window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Consulta para evento') + '&body=' + encodeURIComponent(message);
      } else {
        document.getElementById('form-feedback').textContent =
          'El formulario está listo. Para recibir consultas, configura el correo o número de WhatsApp del negocio en js/main.js.';
      }
    });
  }
});
