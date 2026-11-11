// ALL business content lives here. Review every line and replace with your real details.
export const business = {
  name: 'REPA KARISIMBI',
  legal: 'REPA KARISIMBI GROUP LTD',
  tagline: 'Go Smart With Us',
  address: 'Near Makuza Plaza, close to the mosque, Kigali, Rwanda',
  phone: '',     // e.g. '+250 7XX XXX XXX'  (shown only when filled)
  whatsapp: '250780511056',
  hours: '',     // e.g. 'Mon–Sat, 8:00–18:00'
}
export const mapQuery = 'Makuza Plaza, Kigali, Rwanda' // replace with your exact Google Maps place name for a precise pin

// Free-to-use Unsplash photography. Replace an image URL with a local file in /public/images when available.
export const u = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
export const photos = { about: u('photo-1531297484001-80022131f5a1', 1400) }

export const services = [
  { n: 'Laptops', d: 'Business and professional laptops, selected for reliability and everyday performance.', img: u('photo-1517336714731-489689fd1ca8') },
  { n: 'Desktops & Workstations', d: 'Desktop systems for offices, studios and demanding workloads.', img: u('photo-1587202372775-e229f172b9d7') },
  { n: 'Accessories & Peripherals', d: 'Monitors, keyboards, storage, networking and the equipment that completes a setup.', img: u('photo-1527443224154-c4a3942d3acf') },
  { n: 'Gaming Gear', d: 'Performance hardware and accessories for serious gaming.', img: u('photo-1593305841991-05c297ba4575') },
  { n: 'Smart Devices', d: 'Phones, wearables and connected devices for work and home.', img: u('photo-1511707171634-5f897ff02aa9') },
  { n: 'Advice & Setup Support', d: 'Practical guidance on choosing the right equipment and getting it running properly.', img: u('photo-1518770660439-4636190af475') },
]

export const offerings = [
  { n: 'Business-ready laptops', d: 'Portable systems selected around your actual workload, with practical guidance on memory, storage, and performance.', img: u('photo-1531297484001-80022131f5a1') },
  { n: 'Desktop & workstation builds', d: 'Dependable desktop computers for focused office work, creative production, and more demanding professional tasks.', img: u('photo-1541807084-5c52b6b3adef') },
  { n: 'Displays & accessories', d: 'The right monitor, input devices, storage, and connectivity to make a workspace more comfortable and capable.', img: u('photo-1518770660439-4636190af475') },
  { n: 'Gaming performance', d: 'Explore gaming equipment and components chosen to balance responsive performance with lasting value.', img: u('photo-1542751371-adc38448a05e') },
  { n: 'Smart devices', d: 'Personal technology for staying connected and productive, with straightforward help comparing your options.', img: u('photo-1523206489230-c012c64b2b48') },
  { n: 'Setup & technology advice', d: 'Get clear recommendations and practical setup guidance before you buy, and help when you need to get started.', img: u('photo-1498050108023-c5249f4df085') },
]

export const models = [
  { id: 'laptop', cat: 'Laptops', name: 'Professional Laptops', blurb: 'Slim, durable machines for people who work on the move.', img: u('photo-1496181133206-80ce9b88a853') },
  { id: 'tower', cat: 'Desktops', name: 'Desktops & Workstations', blurb: 'Powerful, quiet systems built for sustained, demanding use.', img: u('photo-1593640408182-31c70c8268f5') },
  { id: 'monitor', cat: 'Displays', name: 'Studio Displays', blurb: 'Immersive, color-rich screens for creative work and focused productivity.', img: u('photo-1527443224154-c4a3942d3acf') },
  { id: 'phone', cat: 'Smart Devices', name: 'Smart Devices', blurb: 'Connected devices that keep you productive wherever you are.', img: u('photo-1511707171634-5f897ff02aa9') },
]

export const why = [
  ['Local and accessible', 'A physical location in central Kigali. Come in, see the equipment and speak to a person.'],
  ['Honest guidance', 'We help you choose what fits your needs, not simply what is most expensive.'],
  ['Quality first', 'We care about the products we put in your hands and stand behind how we serve you.'],
  ['Clear communication', 'Straight answers, no confusing jargon, and follow-up when you need it.'],
  ['A long-term relationship', 'We aim to be the technology partner you return to, for individuals and businesses alike.'],
]

export const standards = [
  ['Integrity', 'We say what we can do and do what we say. Trust is the foundation of every customer relationship.'],
  ['Quality', 'We pay attention to detail in the products we supply and in the service around them.'],
  ['Service', 'Every customer, from individuals to organisations, is treated with respect and patience.'],
]

export const faqs = [
  ['Where is REPA KARISIMBI located?', 'We are near Makuza Plaza, close to the mosque, in Kigali, Rwanda. Use the map on this page for directions.'],
  ['What can I enquire about?', 'Laptops, desktops and workstations, accessories, gaming gear and smart devices, as well as advice and setup support.'],
  ['Can I get advice before choosing equipment?', 'Yes. Visit us or get in touch, tell us how you will use the equipment, and we will help you decide.'],
  ['Do you work with businesses as well as individuals?', 'Yes. We serve individual customers and organisations that need dependable technology.'],
  ['How do I get in touch?', 'Visit us in person or use the contact details on the Contact page.'],
]
