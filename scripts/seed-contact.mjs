import 'dotenv/config'

const BASE_URL = 'http://localhost:1337/api'
const TOKEN = process.env.STRAPI_SEED_TOKEN

const headers = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${TOKEN}`,
}

console.log('📝  Seeding Contact Info...')

const res = await fetch(`${BASE_URL}/contact-info`, {
  method: 'PUT',
  headers,
  body: JSON.stringify({
    data: {
      email: 'hello@manaakhz.com',
      whatsapp_number: '218925337531',   // بدون + أو مسافات — مطلوب لـ WhatsApp Web
      location_ar: 'البيضاء، ليبيا',
      location_en: 'Al-Bayda, Libya',
      phones: [
        {
          number: '+218 92 533 7531',
          label_ar: 'الهاتف الرئيسي',
          label_en: 'Primary Phone',
        },
        {
          number: '+218 91 533 7531',
          label_ar: 'هاتف بديل',
          label_en: 'Alternative Phone',
        },
      ],
      social_links: [
        {
          platform: 'whatsapp',
          url: 'https://wa.me/218925337531',
          label: 'WhatsApp',
        },
        {
          platform: 'facebook',
          url: 'https://facebook.com/manaakhz',
          label: 'Facebook',
        },
        {
          platform: 'youtube',
          url: 'https://youtube.com/@manaakhz',
          label: 'YouTube',
        },
      ],
    },
  }),
})

const data = await res.json()
if (!res.ok) {
  console.error('❌', JSON.stringify(data, null, 2))
  process.exit(1)
}

console.log('✅  Contact Info seeded successfully')
console.log('⚠️  Update the phone numbers and social URLs with real data before production')
