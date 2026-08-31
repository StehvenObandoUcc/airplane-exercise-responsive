# Skyline Airways — Aplicación Responsive de Selección de Asientos y Checkout

Aplicación web moderna y responsive para selección de asientos de avión y pasarela de pago para la ruta **BOG → MDE**, inspirada visualmente en el diseño de interfaces aéreas de alta fidelidad y construida con **Next.js (App Router)**, **React**, **JavaScript** y **Tailwind CSS**.

🌐 **Demo en vivo en Vercel**: [https://airplane-exercise-responsive.vercel.app](https://airplane-exercise-responsive.vercel.app)

---

## Características Principales

1. **Ilustración del Avión 100% Tailwind CSS / HTML**:
   - Fuselaje horizontal aerodinámico, cabina de mando, ventanillas porthole, alas con transformaciones CSS y sombras suaves.
   - **Estela blanca de vapor (contrails)** animada en bucle infinito recorriendo aerodinámicamente detrás del avión.
   - **Navegación interactiva en el avión**: soporte para scroll de rueda (`wheel`), deslizamiento táctil (`swipe`) o clic directo sobre el fuselaje para alternar entre las secciones 1, 2 y 3.
   - Selector dinámico de cabina con recuadro interactivo y etiqueta negra que se desplaza suavemente según la sección activa (`BUSINESS`, `PREMIUM`, `ECONOMY`).
   - Sin uso de imágenes externas ni SVGs descargados.

2. **Mapa de Asientos Interactivo y Adaptativo**:
   - **Desktop**: Disposición horizontal con mamparos decorativos laterales, números de fila superiores (1..8) y columnas A-B-C / D-E-F (Referencia 1).
   - **Mobile**: Disposición vertical fluida con columnas A-B-C / D-E-F y números de fila en el pasillo central (Referencia 2).
   - Asientos ergonómicos con respaldo y cojín inferior con tamaño estándar uniforme (`w-10 h-10`).
   - Estados: **Disponible** (blanco/borde), **Ocupado** (gris atenuado `#B7B7C0`, deshabilitado), **Tu selección** (morado brillante `#5A3FEA` con resplandor).

3. **Control de Selección Inteligente**:
   - Soporte para selección múltiple con **límite de 4 asientos**.
   - Notificación visual accesible al intentar superar el límite.
   - Persistencia de selección al navegar entre cabinas.
   - Chips interactivos con botón para remover asientos individuales.

4. **Resumen de Reserva Responsive**:
   - **Desktop**: Barra blanca flotante con chips, total con contador numérico animado (`AnimatedPrice`) y botón verde lima `#C8FF3D`.
   - **Mobile**: Barra fija inferior en fondo negro (`#121214`) con esquinas redondeadas `rounded-t-[32px]`.

5. **Pasarela de Pago y Emisión de Ticket**:
   - Formateo en tiempo real: número de tarjeta con espacios cada 4 dígitos, fecha `MM/AA`, titular en mayúsculas y CVC.
   - Estado de procesamiento con spinner (`1.2s`).
   - Confirmación con pase de abordar digital y **código PNR dinámico** (ej. `SKY-A7F3K9`, `BOG-8M2QX`).

---

## Estructura del Proyecto

```
├── app/
│   ├── layout.js              # Metadatos, fuentes y envoltura raíz
│   ├── page.js                # Página principal integrada
│   └── globals.css           # Estilos base de Tailwind y animaciones de estela
├── components/
│   ├── FlightHeader.jsx       # Cabecera con info de vuelo y avatar
│   ├── AircraftIllustration.jsx # Avión horizontal 100% CSS/HTML con estela y scroll
│   ├── CabinTabs.jsx          # Selector de secciones en píldora (1, 2, 3)
│   ├── CabinPreviewCard.jsx   # Tarjeta oscura 3D Rendering (Desktop)
│   ├── SeatMap.jsx            # Mapa de asientos simétrico y centrado
│   ├── SeatButton.jsx         # Botón de asiento con forma física
│   ├── SeatLegend.jsx         # Leyenda visual de estados
│   ├── BookingSummary.jsx     # Barra de resumen responsive con contador animado
│   ├── SelectedSeatChip.jsx   # Chips de asientos seleccionados
│   ├── PaymentSheet.jsx       # Modal y Bottom Sheet de pago
│   └── ReservationSuccess.jsx # Confirmación con ticket y código PNR
├── data/
│   └── cabinData.js           # Datos de cabinas y vuelo BOG → MDE
├── hooks/
│   └── useSeatSelection.js    # Hook de gestión de asientos y tope de 4
├── lib/
│   ├── formatCurrency.js      # Formateador de moneda USD
│   └── generateTicketCode.js  # Generador de códigos PNR
├── public/
│   └── .gitkeep
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## Instalación y Ejecución Local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador**:
   Visita [http://localhost:3000](http://localhost:3000)
