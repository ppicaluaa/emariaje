// Catálogo editable de EMARIAJES.
// Cambia name, description, price, category, color y available por los datos reales.
// Las rutas de imágenes corresponden a los archivos del ZIP productos.zip.
// category: usa "recamadas", "tela", "lentejuela" o "religiosa".
// color: usa "beige", "rosado", "azul", "negro" o "marron".

export const products = [
  {
    id: "moc-001",
    name: "Mochila Mariana",
    description: "Una pieza artesanal inspirada en la devoción mariana, donde la fe y la tradición se unen en un diseño lleno de significado.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "religiosa", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-001-principal.webp",
      "moc-001-alternativa.webp",
      "moc-001-modelo.webp",
    ]
  },
  {
    id: "moc-002",
    name: "Mochila Recamada En Perlas",
    description: "Diseño artesanal recamado con perlas y detalles bordados que hacen de cada pieza una creación única.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "rosado", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-002-principal.webp",
      "moc-002-alternativa.webp",
      "moc-002-modelo.webp",
    ]
  },
  {
    id: "moc-003",
    name: "Mochila En Tela Lentejuela",
    description: "Diseño artesanal en tela con lentejuelas, perfecto para destacar con elegancia y personalidad.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "lentejuela", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-003-principal.webp",
      "moc-003-alternativa.webp",
      "moc-003-modelo.webp",
    ]
  },
  {
    id: "moc-004",
    name: "Mochila Recamada En Perla",
    description: "Diseño artesanal recamado con perlas y delicados detalles que realzan su elegancia.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-004-principal.webp",
      "moc-004-alternativa.webp",
      "moc-004-modelo.webp",
    ]
  },
  {
    id: "moc-005",
    name: "Mochila Recamada En Perla",
    description: "Diseño artesanal recamado con perlas y delicados detalles que realzan su elegancia.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "marron", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-005-principal.webp",
      "moc-005-alternativa.webp",
      "moc-005-modelo.webp",
    ]
  },
  {
    id: "moc-006",
    name: "Mochila Recamada En Perla",
    description: "Diseño artesanal recamado con perlas y delicados detalles que realzan su elegancia.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-006-principal.webp",
      "moc-006-alternativa.webp",
      "moc-006-modelo.webp",
    ]
  },
  {
    id: "moc-007",
    name: "Mochila Artesanal En Mostacilla",
    description: "Mochila artesanal en mostacilla con un diseño geométrico que combina tonos beige, negro y cobrizo.",
    price: 320000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "mostacilla", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "marron", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-007-principal.webp",
      "moc-007-alternativa.webp",
      "moc-007-modelo.webp",
    ]
  },
  {
    id: "moc-008",
    name: "Mochila Artesanal En Mostacilla",
    description: "Mochila artesanal en mostacilla con un diseño geométrico que combina tonos beige, negro y cobrizo.",
    price: 350000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "mostacilla", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | cuero | argollas
    color: "blanco", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    images: [
      "moc-008-principal.webp",
      "moc-008-alternativa.webp",
      "moc-008-modelo.webp",
    ]
  },
  {
    id: "moc-009",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "marron", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-009-principal.webp",
      "moc-009-alternativa.webp",
      "moc-009-modelo.webp",
    ]
  },
  {
    id: "moc-010",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-010-principal.webp",
      "moc-010-alternativa.webp",
      "moc-010-modelo.webp",
    ]
  },
  {
    id: "moc-011",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "amarillo", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-011-principal.webp",
      "moc-011-alternativa.webp",
      "moc-011-modelo.webp",
    ]
  },
  {
    id: "moc-012",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-012-principal.webp",
      "moc-012-alternativa.webp",
      "moc-012-modelo.webp",
    ]
  },
  {
    id: "moc-013",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "amarillo", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-013-principal.webp",
      "moc-013-modelo.webp",
    ]
  },
  {
    id: "moc-014",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal en tono plateado, con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "plateado", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-014-principal.webp",
      "moc-014-alternativa.webp",
      "moc-014-modelo.webp",
    ]
  },
  {
    id: "moc-015",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal en tono verde olivo, con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuacas | mostacilla | cuero | argollas
    color: "verde", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-015-principal.webp",
      "moc-015-alternativa.webp",
      "moc-015-modelo.webp",
    ]
  },
  {
    id: "moc-016",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "arahuaca", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | cuero | argollas
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-016-principal.webp",
      "moc-016-alternativa.webp",
      "moc-016-modelo1.webp",
      "moc-016-modelo2.webp",      
    ]
  },
  {
    id: "moc-017",
    name: "Mochila En Mostacilla Mini",
    description: "Mochila mini en mostacilla con diseño geométrico en tonos beige, negro y cobrizo.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "mostacilla", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "multicolor", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-017-principal.webp",
      "moc-017-alternativa.webp",
      "moc-017-modelo.webp",
    ]
  },
  {
    id: "moc-018",
    name: "Mochila En Cuero",
    description: "Mochila artesanal en cuero azul oscuro con detalles marrones y herrajes dorados que aportan un estilo moderno y elegante.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "cuero", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "azul", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-018-principal.webp",
      "moc-018-alternativa.webp",
      "moc-018-contexto.webp",
      "moc-018-modelo.webp",
    ]
  },
  {
    id: "moc-019",
    name: "Mochila En Cuero",
    description: "Mochila artesanal en cuero color miel, con bordes tejidos y delicados flecos decorativos que resaltan su estilo natural y elegante.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "cuero", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "miel", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-019-principal.webp",
      "moc-019-alternativa.webp",
      "moc-019-modelo.webp",
    ]
  },
  {
    id: "moc-020",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "arahuaca", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "negro", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-020-principal.webp",
      "moc-020-alternativa.webp",
      "moc-020-modelo1.webp",
      "moc-020-modelo2.webp",
    ]
  },
  {
    id: "moc-021",
    name: "Mochila En Mostacilla Mini",
    description: "Mochila mini en mostacilla con diseño geométrico en tonos beige, negro y cobrizo.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "mostacilla", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "blanco", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-021-principal.webp",
      "moc-021-alternativa.webp",
      "moc-021-modelo1.webp",
    ]
  },
  {
    id: "moc-022",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "arahuaca", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "multicolor", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-022-principal.webp",
      "moc-022-alternativa.webp",
      "moc-022-modelo1.webp",
      "moc-022-modelo2.webp",
    ]
  },
  {
    id: "moc-023",
    name: "Mochila En Cuero",
    description: "Mochila artesanal en cuero color marron, con bordes tejidos y delicados flecos decorativos que resaltan su estilo natural y elegante.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "cuero", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "marron", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-023-principal.webp",
      "moc-023-alternativa.webp",
      "moc-023-modelo.webp",
    ]
  },
  {
    id: "moc-024",
    name: "Mochila En Cuero",
    description: "Mochila artesanal en cuero color negro, con bordes tejidos y delicados flecos decorativos que resaltan su estilo natural y elegante.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "cuero", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "negro", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-024-principal.webp",
      "moc-024-alternativa.webp",
      "moc-024-modelo.webp",
    ]
  },
  {
    id: "moc-025",
    name: "Mochila Artesanal En Mostacilla",
    description: "Mochila artesanal en mostacilla, con diseños geométricos multicolores, detalles únicos, elegancia y tradición colombiana.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "mostacilla", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-025-principal.webp",
      "moc-025-alternativa.webp",
      "moc-025-modelo.webp",
    ]
  },
  {
    id: "moc-026",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal en tono beige, con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-026-principal.webp",
      "moc-026-alternativa.webp",
      "moc-026-modelo.webp",
    ]
  },
  {
    id: "moc-027",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "arahuaca", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "multicolor", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-027-principal.webp",
      "moc-027-alternativa.webp",
      "moc-027-modelo1.webpg",
      "moc-027-modelo2.webp",
    ]
  },
   {
    id: "moc-028",
    name: "Mochila En Tela Lentejuela",
    description: "Diseño artesanal en tela con lentejuelas, perfecto para destacar con elegancia y personalidad.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "lentejuela", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "rosado", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-028-principal.webp",
      "moc-028-alternativa.webp",
      "moc-028-modelo.webp",
    ]
  },
  {
    id: "moc-029",
    name: "Mochila Mariana",
    description: "Una pieza artesanal inspirada en la devoción mariana, donde la fe y la tradición se unen en un diseño lleno de significado.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "religiosa", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "blanco", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-029-principal.webp",
      "moc-029-alternativa.webp",
      "moc-029-modelo.webp",
    ]
  },
  {
    id: "moc-030",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "arahuaca", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "gris", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-030-principal.webp",
      "moc-030-alternativa.webp",
      "moc-030-modelo1.webp",
      "moc-030-modelo2.webp",
    ]
  },
  {
    id: "moc-031",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-031-principal.webp",
      "moc-031-alternativa.webp",
      "moc-031-modelo.webp",
    ]
  },
  {
    id: "moc-032",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-032-principal.webp",
      "moc-032-alternativa.webp",
      "moc-032-modelo.webp",
    ]
  },
  {
    id: "moc-033",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "miel", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-033-principal.webp",
      "moc-033-alternativa.webp",      
    ]
  },
  {
    id: "moc-034",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "multicolor", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-034-principal.webp",
      "moc-034-alternativa.webp", 
      "moc-034-modelo.webp",     
    ]
  },
  {
    id: "moc-035",
    name: "Mochila Bailarina En Mostacilla",
    description: "La Mochila Bailarina en Mostacilla cautiva con sus cascadas de flecos artesanales que imitan el movimiento.",
    price: 450000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "mostacilla", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "negro", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-035-principal.webp",
      "moc-035-alternativa.webp", 
      "moc-035-modelo.webp",     
    ]
  },
  {
    id: "moc-036",
    name: "Mochila Bailarina En Mostacilla",
    description: "La Mochila Bailarina en Mostacilla cautiva con sus cascadas de flecos artesanales que imitan el movimiento.",
    price: 450000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "mostacilla", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "plateado", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel | vinotinto
    available: true,
    images: [
      "moc-036-principal.webp",
      "moc-036-alternativa.webp", 
      "moc-036-modelo.webp",     
    ]
  },
  {
    id: "moc-037",
    name: "Mochila En Cuero",
    description: "Mochila artesanal en cuero color vinotinto, con bordes tejidos y delicados flecos decorativos que resaltan su estilo natural y elegante.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "cuero", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "vinotinto", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel | vinotinto
    available: true,
    images: [
      "moc-037-principal.webp",
      "moc-037-alternativa.webp", 
      "moc-037-modelo.webp",     
    ]
  },
  {
    id: "moc-038",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "arahuaca", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "multicolor", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel | vinotinto
    available: true,
    images: [
      "moc-038-principal.webp",
      "moc-038-alternativa.webp", 
      "moc-038-modelo1.webp",
      "moc-038-modelo2.webp",     
    ]
  },
  {
    id: "moc-039",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "arahuaca", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "multicolor", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel | vinotinto
    available: true,
    images: [
      "moc-039-principal.webp",
      "moc-039-alternativa.webp", 
      "moc-039-modelo1.webp",
      "moc-039-modelo2.webp",     
    ]
  },
  {
    id: "moc-040",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "arahuaca", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "multicolor", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel | vinotinto
    available: true,
    images: [
      "moc-040-principal.webp",
      "moc-040-alternativa.webp", 
      "moc-040-modelo1.webp",
      "moc-040-modelo2.webp",     
    ]
  },
  {
    id: "moc-041",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "verde", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel | vinotinto
    available: true,
    images: [
      "moc-041-principal.webp",
      "moc-041-alternativa.webp", 
      "moc-041-modelo.webp",    
    ]
  },
  {
    id: "moc-042",
    name: "Mochila Mariana",
    description: "Una pieza artesanal inspirada en la devoción mariana, donde la fe y la tradición se unen en un diseño lleno de significado.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "religiosa", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel | vinotinto
    available: true,
    images: [
      "moc-042-principal.webp",
      "moc-042-alternativa.webp", 
      "moc-042-modelo.webp",    
    ]
  },
  {
    id: "moc-043",
    name: "Mochila Mariana",
    description: "Una pieza artesanal inspirada en la devoción mariana, donde la fe y la tradición se unen en un diseño lleno de significado.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "religiosa", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel | vinotinto
    available: true,
    images: [
      "moc-043-principal.webp",
      "moc-043-alternativa.webp", 
      "moc-043-modelo.webp",    
    ]
  },
  {
    id: "moc-044",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "plateado", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-044-principal.webp",
      "moc-044-alternativa.webp", 
      "moc-044-modelo.webp",     
    ]
  },
  {
    id: "moc-045",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-045-principal.webp",
      "moc-045-alternativa.webp", 
      "moc-045-modelo.webp",     
    ]
  },
  {
    id: "moc-046",
    name: "Mochila Con Argollas",
    description: "Mochila artesanal con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 165000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "marron", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-046-principal.webp",
      "moc-046-alternativa.webp", 
      "moc-046-modelo.webp",     
    ]
  },
   {
    id: "moc-047",
    name: "Mochila Con Perlas Dorada",
    description: "Mochila artesanal con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 330000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "argollas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-047-principal.webp",
      "moc-047-alternativa.webp", 
      "moc-047-modelo1.webp",  
      "moc-047-modelo2.webp",   
    ]
  },
   {
    id: "moc-048",
    name: "Mochila Con Lentejuelas",
    description: "Mochila artesanal con tejido detallado y argollas decorativas que aportan un estilo moderno y original.",
    price: 330000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "lentejuela", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-048-principal.webp",
      "moc-048-alternativa.webp", 
      "moc-048-modelo1.webp",
      "moc-048-modelo2.webp",     
    ]
  },
   {
    id: "moc-049",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "negro", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-049-principal.webp",
      "moc-049-alternativa.webp", 
      "moc-049-modelo.webp",    
    ]
  },
   {
    id: "moc-050",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "beige", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-050-principal.webp",
      "moc-050-alternativa.webp", 
      "moc-050-modelo.webp",   
    ]
  },
   {
    id: "moc-051",
    name: "Mochila Recamada Con Flores y Perlas",
    description: "Mochila artesanal con delicadas flores recamadas y perlas que aportan elegancia y encanto.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "recamadas", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "miel", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-051-principal.webp",
      "moc-051-alternativa.webp", 
      "moc-051-modelo.webp",     
    ]
  },
   {
    id: "moc-052",
    name: "Mochila Arahuaca Con Cuero",
    description: "Mochila arahuaca con detalles en cuero que combinan tradición artesanal, resistencia y estilo auténtico.",
    price: 225000, // Escribe el precio en pesos colombianos, por ejemplo: 250000
    category: "lentejuela", // recamadas | tela | lentejuela | religiosa | arahuaca | mostacilla | argollas | cuero
    color: "miel", // beige | rosado | azul | negro | marron | blanco | gris | verde | amarillo | plateado | multicolor | miel
    available: true,
    images: [
      "moc-052-principal.webp",
      "moc-052-alternativa.webp", 
      "moc-052-modelo1.webp",
      "moc-052-modelo2.webp",     
    ]
  },
];
