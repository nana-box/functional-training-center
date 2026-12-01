document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('formContacto');
  const alertaContainer = document.getElementById('alertaFormulario');

  if (formulario && alertaContainer) {
    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();

      const nombre = document.getElementById('nombre').value.trim();
      const email = document.getElementById('email').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const plan = document.getElementById('plan').value;

      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const digitosTelefono = telefono.replace(/\D/g, '');

      if (nombre === '' || email === '' || telefono === '') {
        mostrarAlerta('Por favor, completa todos los campos obligatorios (*).', 'danger');
        return;
      }

      if (!regexEmail.test(email)) {
        mostrarAlerta('Ingresa un correo electrónico válido (ejemplo: nombre@correo.com).', 'warning');
        return;
      }

      if (digitosTelefono.length < 6) {
        mostrarAlerta('Ingresa un número de teléfono o WhatsApp válido.', 'warning');
        return;
      }

      mostrarAlerta(
        `¡Listo, <strong>${nombre}</strong>! Tu solicitud para <strong>${plan}</strong> fue registrada correctamente.`,
        'success'
      );
      if (plan === '') {
      mostrarAlerta('Por favor seleccione un plan.', 'warning');
      document.getElementById('plan').focus();
      return;
      }
      formulario.reset();
    });
  }

  // Cerrar el menú hamburguesa automáticamente al tocar un enlace en móvil
  document.querySelectorAll('#menuGym .nav-link').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      const menu = document.getElementById('menuGym');
      if (menu && menu.classList.contains('show')) {
        const instanciaCollapse = bootstrap.Collapse.getInstance(menu) || new bootstrap.Collapse(menu, { toggle: false });
        instanciaCollapse.hide();
      }
    });
  });

  function mostrarAlerta(mensaje, tipo) {
    alertaContainer.innerHTML = `
      <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
      </div>
    `;
    alertaContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});