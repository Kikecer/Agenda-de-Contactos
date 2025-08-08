class Contacto {
      constructor(nombre, telefono) {
        this.nombre = nombre;
        this.telefono = telefono;
      }
    }

    class Agenda {
      constructor() {
        this.contactos = [];
      }

      crear(contacto) {
        const existente = this.contactos.find(c => c.nombre.toLowerCase() === contacto.nombre.toLowerCase());
        if (existente) {
          return false; // Ya esta
        }
        this.contactos.push(contacto);
        return true;
      }

      buscar(nombre) {
        return this.contactos.find(c => c.nombre.toLowerCase() === nombre.toLowerCase());
      }

      eliminar(nombre) {
        const index = this.contactos.findIndex(c => c.nombre.toLowerCase() === nombre.toLowerCase());
        if (index !== -1) {
          this.contactos.splice(index, 1);
          return true;
        }
        return false;
      }

      listar() {
        return this.contactos;
      }
    }

    const agenda = new Agenda();

    function limpiarCampos(...ids) {
      ids.forEach(id => document.getElementById(id).value = '');
    }

    function crearContacto() {
      const nombre = document.getElementById('nombre').value.trim();
      const telefono = document.getElementById('telefono').value.trim();

      if (!nombre || !telefono) {
        mostrarResultado('Por favor completa ambos campos.');
        return;
      }

      if (!/^\d+$/.test(telefono)) {
        mostrarResultado('El teléfono debe contener solo números.');
        return;
      }

      const creado = agenda.crear(new Contacto(nombre, telefono));

      if (creado) {
        mostrarResultado(`✅ Contacto "${nombre}" creado correctamente.`);
        limpiarCampos('nombre', 'telefono');
      } else {
        mostrarResultado(`⚠️ Ya existe un contacto con el nombre "${nombre}".`);
      }
    }

    function listarContactos() {
      const lista = agenda.listar();
      if (lista.length === 0) {
        mostrarResultado('📭 No hay contactos guardados.');
        return;
      }

      const resultado = lista
        .map((c, i) => `${i + 1}. ${c.nombre} - ${c.telefono}`)
        .join('\n');
      mostrarResultado(resultado);
    }

    function buscarContacto() {
      const nombre = document.getElementById('buscar').value.trim();
      if (!nombre) {
        mostrarResultado('Ingresa un nombre para buscar.');
        return;
      }

      const contacto = agenda.buscar(nombre);
      if (contacto) {
        mostrarResultado(`🔍 Encontrado:\n${contacto.nombre} - ${contacto.telefono}`);
      } else {
        mostrarResultado(`❌ No se encontró el contacto "${nombre}".`);
      }
      limpiarCampos('buscar');
    }

    function eliminarContacto() {
      const nombre = document.getElementById('eliminar').value.trim();
      if (!nombre) {
        mostrarResultado('Ingresa un nombre para eliminar.');
        return;
      }

      const eliminado = agenda.eliminar(nombre);
      if (eliminado) {
        mostrarResultado(`🗑️ Contacto "${nombre}" eliminado.`);
      } else {
        mostrarResultado(`❌ No se encontró el contacto "${nombre}".`);
      }
      limpiarCampos('eliminar');
    }

    function mostrarResultado(mensaje) {
      document.getElementById('resultado').textContent = mensaje;
    }