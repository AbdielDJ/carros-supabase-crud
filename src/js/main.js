import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY
const supabase    = createClient(supabaseUrl, supabaseKey)

// ── ELEMENTOS ─────────────────────────────────────
const btnCargar    = document.getElementById('btnCargar')
const btnSubmit    = document.getElementById('btn-submit')
const btnCancel    = document.getElementById('btn-cancel')
const formTitle    = document.getElementById('form-title')
const cardsContainer = document.getElementById('cards-container')

const inputMarca    = document.getElementById('input-marca')
const inputModelo   = document.getElementById('input-modelo')
const inputAnio     = document.getElementById('input-anio')
const inputCaballos = document.getElementById('input-caballos')
const inputPrecio   = document.getElementById('input-precio')
const inputImagen   = document.getElementById('input-imagen')

let editingId = null // null = modo crear, número = modo editar

// ── READ ──────────────────────────────────────────
btnCargar.addEventListener('click', () => cargarVehiculos())

async function cargarVehiculos() {
  btnCargar.textContent = 'Cargando...'
  btnCargar.disabled = true

  const { data, error } = await supabase
    .from('vehiculos')
    .select('*')
    .order('id', { ascending: false })

  btnCargar.textContent = 'Recargar'
  btnCargar.disabled = false

  if (error) {
    mostrarError('Error al cargar los vehículos.')
    console.error(error)
    return
  }

  renderCards(data)
}

function renderCards(data) {
  if (!data || data.length === 0) {
    cardsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🚗</div>
        <p>No hay vehículos registrados aún.</p>
      </div>`
    return
  }

  cardsContainer.innerHTML = ''

  data.forEach((auto, index) => {
    const card = document.createElement('div')
    card.className = 'car-card'
    card.style.animationDelay = `${index * 0.07}s`

    const precioFormateado = Number(auto.precio).toLocaleString('es-DO', {
      style: 'currency',
      currency: 'DOP',
      maximumFractionDigits: 0
    })

    const imagenHTML = auto.imagen
      ? `<img class="car-image" src="${auto.imagen}" alt="${auto.marca} ${auto.modelo}">`
      : `<div class="car-image-placeholder">
           <div class="placeholder-icon">🚗</div>
           <div class="placeholder-text">Sin imagen</div>
         </div>`

    card.innerHTML = `
      ${imagenHTML}
      <div class="card-stripe"></div>
      <div class="card-body">
        <div class="card-brand">${auto.marca}</div>
        <div class="card-name">${auto.modelo}</div>
        <div class="card-stats">
          <div class="stat">
            <div class="stat-label">Año</div>
            <div class="stat-value">${auto.año}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Potencia</div>
            <div class="stat-value highlight">${auto.caballos} HP</div>
          </div>
        </div>
        <div class="card-footer">
          <div class="card-price">${precioFormateado}</div>
          <div class="card-btns">
            <button class="btn-edit"   data-id="${auto.id}">✏️ Editar</button>
            <button class="btn-delete" data-id="${auto.id}">🗑️ Eliminar</button>
          </div>
        </div>
      </div>
    `

    card.querySelector('.btn-edit').addEventListener('click',   () => cargarEdicion(auto))
    card.querySelector('.btn-delete').addEventListener('click', () => eliminarVehiculo(auto.id, card))

    cardsContainer.appendChild(card)
  })
}

// ── CREATE ────────────────────────────────────────
btnSubmit.addEventListener('click', async () => {
  const datos = obtenerDatosFormulario()
  if (!datos) return

  btnSubmit.textContent = 'Guardando...'
  btnSubmit.disabled = true

  if (editingId) {
    await actualizarVehiculo(datos)
  } else {
    await insertarVehiculo(datos)
  }

  btnSubmit.disabled = false
})

async function insertarVehiculo(datos) {
  const { error } = await supabase.from('vehiculos').insert([datos])

  if (error) {
    mostrarError('Error al agregar el vehículo.')
    console.error(error)
    btnSubmit.textContent = '➕ Agregar Vehículo'
    return
  }

  mostrarToast('✅ Vehículo agregado correctamente')
  limpiarFormulario()
  cargarVehiculos()
}

// ── UPDATE ────────────────────────────────────────
function cargarEdicion(auto) {
  editingId = auto.id

  inputMarca.value    = auto.marca    || ''
  inputModelo.value   = auto.modelo   || ''
  inputAnio.value     = auto.año      || ''
  inputCaballos.value = auto.caballos || ''
  inputPrecio.value   = auto.precio   || ''
  inputImagen.value   = auto.imagen   || ''

  formTitle.textContent      = '✏️ Editando Vehículo'
  btnSubmit.textContent      = '💾 Guardar Cambios'
  btnCancel.style.display    = 'block'

  // scroll suave al formulario
  document.querySelector('.form-wrapper').scrollIntoView({ behavior: 'smooth' })
}

async function actualizarVehiculo(datos) {
  const { error } = await supabase
    .from('vehiculos')
    .update(datos)
    .eq('id', editingId)

  if (error) {
    mostrarError('Error al actualizar el vehículo.')
    console.error(error)
    btnSubmit.textContent = '💾 Guardar Cambios'
    return
  }

  mostrarToast('✅ Vehículo actualizado correctamente')
  limpiarFormulario()
  cargarVehiculos()
}

// ── DELETE ────────────────────────────────────────
async function eliminarVehiculo(id, card) {
  const confirmar = confirm('¿Estás seguro de que quieres eliminar este vehículo?')
  if (!confirmar) return

  card.style.opacity   = '0.4'
  card.style.transform = 'scale(0.97)'

  const { error } = await supabase
    .from('vehiculos')
    .delete()
    .eq('id', id)

  if (error) {
    mostrarError('Error al eliminar el vehículo.')
    card.style.opacity   = '1'
    card.style.transform = ''
    console.error(error)
    return
  }

  card.style.transition = 'all 0.3s ease'
  card.style.opacity    = '0'
  card.style.transform  = 'scale(0.9)'
  setTimeout(() => card.remove(), 300)
  mostrarToast('🗑️ Vehículo eliminado')
}

// ── CANCELAR EDICIÓN ──────────────────────────────
btnCancel.addEventListener('click', limpiarFormulario)

function limpiarFormulario() {
  editingId = null
  inputMarca.value    = ''
  inputModelo.value   = ''
  inputAnio.value     = ''
  inputCaballos.value = ''
  inputPrecio.value   = ''
  inputImagen.value   = ''

  formTitle.textContent   = '➕ Agregar Vehículo'
  btnSubmit.textContent   = '➕ Agregar Vehículo'
  btnCancel.style.display = 'none'
}

// ── HELPERS ───────────────────────────────────────
function obtenerDatosFormulario() {
  const marca    = inputMarca.value.trim()
  const modelo   = inputModelo.value.trim()
  const año      = parseInt(inputAnio.value)
  const caballos = parseInt(inputCaballos.value)
  const precio   = parseFloat(inputPrecio.value)
  const imagen   = inputImagen.value.trim() || null

  if (!marca || !modelo || !año || !caballos || !precio) {
    mostrarError('Por favor completa todos los campos obligatorios.')
    return null
  }

  return { marca, modelo, año, caballos, precio, imagen }
}

function mostrarToast(msg) {
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.textContent = msg
  document.body.appendChild(toast)
  setTimeout(() => toast.classList.add('toast-show'), 10)
  setTimeout(() => {
    toast.classList.remove('toast-show')
    setTimeout(() => toast.remove(), 400)
  }, 3000)
}

function mostrarError(msg) {
  mostrarToast('❌ ' + msg)
}