import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

const btn            = document.getElementById('btnCargar')
const cardsContainer = document.getElementById('cards-container')

btn.addEventListener('click', async () => {
  btn.textContent = 'Cargando...'
  btn.disabled = true

  const { data, error } = await supabase
    .from('vehiculos')
    .select('*')

  btn.textContent = 'Cargar Vehículos'
  btn.disabled = false

  if (error) {
    console.error(error)
    cardsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⚠️</div>
        <p>Error al cargar los vehículos. Intenta de nuevo.</p>
      </div>
    `
    return
  }

  if (!data || data.length === 0) {
    cardsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🚗</div>
        <p>No hay vehículos registrados aún.</p>
      </div>
    `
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
      : `
        <div class="car-image-placeholder">
          <div class="placeholder-icon">🚗</div>
          <div class="placeholder-text">Sin imagen</div>
        </div>
      `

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
          <button class="btn-action" data-id="${auto.id}">Ver detalle</button>
        </div>
      </div>
    `

    card.querySelector('.btn-action').addEventListener('click', () => verDetalle(auto))
    cardsContainer.appendChild(card)
  })
})

function verDetalle(auto) {
  alert(`🚗 ${auto.marca} ${auto.modelo}\n📅 Año: ${auto.año}\n⚡ Potencia: ${auto.caballos} HP\n💰 Precio: $${Number(auto.precio).toLocaleString()}`)
}