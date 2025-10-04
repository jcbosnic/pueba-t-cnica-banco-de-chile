
const bold = (s) => `<strong class="font-bold">${s}</strong>`

export default [
  {
    id: 'slide-1',
    text: `<p>Hazte cliente empresa del Banco de Chile y <b>obtén tu producto a costo $0*</b></p>`,
    ctas: {
      primary:   { label: 'QUIERO CONTRATAR', href: '#' },
      secondary: { label: 'NUESTRAS TARIFAS', href: '#' }
    },
    image: new URL('@/assets/images/image-banner-1.png', import.meta.url).href,
  },
  {
    id: 'slide-2',
    text: `<p>Entrego componentes escalables y <b>diseño consistente.</b></p>`,

    ctas: {
      primary:   { label: 'QUIERO CONTRATAR', href: '#' },
      secondary: { label: 'NUESTRAS TARIFAS', href: '#' }
    },
    image: new URL('@/assets/images/image-banner-2.png', import.meta.url).href,
  },
  {
    id: 'slide-3',
    text: `<p>Cobros y pagos a tus contactos, <b>más rápidos y seguros.</b></p>`,
 
    ctas: {
      primary:   { label: 'QUIERO CONTRATAR', href: '#' },
      secondary: { label: 'NUESTRAS TARIFAS', href: '#' }
    },
    image: new URL('@/assets/images/image-banner-3.png', import.meta.url).href,
    },
]
