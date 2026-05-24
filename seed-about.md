# Prompt — Seed Script لإدخال بيانات السيرة الشخصية في Strapi

## التعليمات للـ AI

```
Read these files first:
1. _ai/CONTEXT.md
2. _ai/TODO.md

Then do task 3.2 only:
Create a Node.js seed script that inserts all real biography data into Strapi via its REST API.
The script lives at: backend/scripts/seed-about.mjs
Run it AFTER Strapi is running on localhost:1337 and an API token exists in .env
```

---

## المهمة: أنشئ الملف `backend/scripts/seed-about.mjs`

```javascript
// backend/scripts/seed-about.mjs
// Run: node backend/scripts/seed-about.mjs
// Requirements: Strapi running on :1337, STRAPI_SEED_TOKEN set in backend/.env

import 'dotenv/config'

const BASE_URL = 'http://localhost:1337/api'
const TOKEN = process.env.STRAPI_SEED_TOKEN

if (!TOKEN) {
  console.error('❌  Set STRAPI_SEED_TOKEN in backend/.env first')
  process.exit(1)
}

const headers = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${TOKEN}`,
}

async function post(endpoint, data) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'PUT', // About & ContactInfo are Single Types → PUT
    headers,
    body: JSON.stringify({ data }),
  })
  const json = await res.json()
  if (!res.ok) {
    console.error(`❌  ${endpoint}:`, JSON.stringify(json, null, 2))
    process.exit(1)
  }
  return json
}

async function postCollection(endpoint, data) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ data }),
  })
  const json = await res.json()
  if (!res.ok) {
    console.error(`❌  ${endpoint}:`, JSON.stringify(json, null, 2))
    process.exit(1)
  }
  return json
}

// ─── 1. About (Single Type) ────────────────────────────────────────────────

console.log('📝  Seeding About...')

await post('/about', {
  name_ar: 'مناع خير حسن زيد',
  name_en: 'Manaa Khair Hassan Zaid',
  title_ar: 'مهندس إلكترونيات ومصمم دوائر',
  title_en: 'Electronics Engineer & Circuit Designer',
  bio_ar:
    'مهندس إلكترونيات واتصالات خريج جامعة قاريونس عام 1994، أقيم في ليبيا منذ عام 1971. أعمل في مجال صيانة وتصميم الدوائر والأجهزة الإلكترونية منذ أكثر من ثلاثين عاماً، وأشغل حالياً منصب مهندس صيانة في مركز طيبة للتصوير الطبي بمدينة البيضاء.',
  bio_en:
    'Electronics and Communications Engineer, graduated from Qaryounis University in 1994. Residing in Libya since 1971. Over thirty years of experience in electronics maintenance and circuit design, currently working as a maintenance engineer at Taibah Medical Imaging Center in Al-Bayda.',
  birth_date: '1970-09-02',
  birth_place_ar: 'لبنان - صور',
  birth_place_en: 'Lebanon - Tyre',
  nationality_ar: 'فلسطيني - مقيم في ليبيا',
  nationality_en: 'Palestinian - Resident in Libya',
  marital_status_ar: 'متزوج وأب لخمسة أطفال',
  marital_status_en: 'Married with five children',
  phone: '+218 92 533 7531',
  education_ar: 'بكالوريوس هندسة كهربائية وإلكترونية — جامعة قاريونس، كلية الهندسة، 1994',
  education_en:
    'B.Sc. in Electrical & Electronics Engineering — Qaryounis University, Faculty of Engineering, 1994',
  memberships_ar: JSON.stringify([
    'عضو في نقابة المهندسين',
    'عضو في جمعية المخترعين الليبيين',
    'رئيس الجمعية العلمية بكلية الهندسة الإلكترونية — جامعة قاريونس (1992–1994)',
  ]),
  memberships_en: JSON.stringify([
    'Member of the Engineers Syndicate',
    'Member of the Libyan Inventors Society',
    'President of the Scientific Society, Faculty of Electronics Engineering — Qaryounis University (1992–1994)',
  ]),
  skills_ar: JSON.stringify([
    'تصميم دوائر إلكترونية',
    'صيانة أجهزة طبية',
    'برمجة MicroC',
    'برمجة Visual Basic',
    'منظومات مراقبة CCTV',
    'أجهزة إنذار',
    'تصميم مواقع إنترنت',
  ]),
  skills_en: JSON.stringify([
    'Electronic Circuit Design',
    'Medical Equipment Maintenance',
    'MicroC Programming',
    'Visual Basic Programming',
    'CCTV Surveillance Systems',
    'Alarm Systems',
    'Web Design',
  ]),
})

console.log('✅  About seeded')

// ─── 2. Work Experience (Collection Type) ──────────────────────────────────

console.log('📝  Seeding Work Experience...')

const experiences = [
  {
    period_ar: '2015 – حتى الآن',
    period_en: '2015 – Present',
    place_ar: 'مركز طيبة للتصوير الطبي — البيضاء',
    place_en: 'Taibah Medical Imaging Center — Al-Bayda',
    role_ar: 'مهندس صيانة',
    role_en: 'Maintenance Engineer',
    description_ar:
      'مركز متخصص في التصوير الطبي بكافة أنواعه: رنين مغناطيسي، أشعة مقطعية، أشعة إكس، ماموغرافي، بانوراما.',
    description_en:
      'Specialized center for all types of medical imaging: MRI, CT scan, X-ray, mammography, panorama.',
    sort_order: 1,
  },
  {
    period_ar: '2012 – 2014',
    period_en: '2012 – 2014',
    place_ar: 'شركة التقنية الجديدة للإلكترونيات — بنغازي',
    place_en: 'New Technology Electronics Company — Benghazi',
    role_ar: 'مهندس صيانة وتركيب',
    role_en: 'Installation & Maintenance Engineer',
    description_ar:
      'شركة متخصصة في بيع وتركيب الأجهزة الإلكترونية والكهربية: كاميرات مراقبة، أجهزة إنذار، شاشات عرض كبيرة. سافرت للصين مرتين لشراء بضاعة للشركة.',
    description_en:
      'Specialized in selling and installing electronics: surveillance cameras, alarm systems, large display screens. Traveled to China twice for procurement.',
    sort_order: 2,
  },
  {
    period_ar: '2009 – 2012',
    period_en: '2009 – 2012',
    place_ar: 'شركة المهندسون العرب لصيانة الأجهزة الطبية — بنغازي',
    place_en: 'Arab Engineers Medical Equipment Co. — Benghazi',
    role_ar: 'رئيس قسم التطوير والتصنيع',
    role_en: 'Head of R&D Department',
    description_ar:
      'رأست قسم تطوير وتصنيع الأجهزة الطبية. عملنا على تصميم: جهاز قياس السكر، جهاز رسم القلب، ماكينة CNC، وجهاز قياس درجة الحرارة والرطوبة.',
    description_en:
      'Led the medical device R&D department. Worked on designing: glucometer, ECG machine, CNC machine, and temperature/humidity controller.',
    sort_order: 3,
  },
  {
    period_ar: '2003 – 2009',
    period_en: '2003 – 2009',
    place_ar: 'مركز الأحمر لصيانة الأجهزة الإلكترونية — بنغازي',
    place_en: 'Al-Ahmar Electronics Maintenance Center — Benghazi',
    role_ar: 'مهندس متخصص',
    role_en: 'Specialist Engineer',
    description_ar:
      'أول مركز في ليبيا لصيانة الأجهزة الإلكترونية وتوفير قطع الغيار الأصلية. وكيل معتمد لمكبرات الصوت AHUJA الهندية. عملت في: منظومات المراقبة المرئية، أنظمة التحكم، أجهزة الإنذار، الأجهزة الطبية.',
    description_en:
      'First electronics maintenance center in Libya with original spare parts. Authorized agent for Indian AHUJA amplifiers. Specialized in: CCTV systems, control systems, alarm devices, and medical equipment.',
    sort_order: 4,
  },
  {
    period_ar: '1995 – 2002',
    period_en: '1995 – 2002',
    place_ar: 'مركز قاريونس لصيانة الأجهزة الإلكترونية — بنغازي',
    place_en: 'Qaryounis Electronics Maintenance Center — Benghazi',
    role_ar: 'مهندس صيانة',
    role_en: 'Maintenance Engineer',
    description_ar: 'أول مركز عملت به بعد التخرج مباشرة، متخصص في صيانة الأجهزة الإلكترونية.',
    description_en: 'First workplace after graduation, specialized in electronics maintenance.',
    sort_order: 5,
  },
]

for (const exp of experiences) {
  await postCollection('/work-experiences', exp)
  console.log(`  ✅  ${exp.place_en}`)
}

// ─── 3. Social Links (Collection Type) ─────────────────────────────────────

console.log('📝  Seeding Social Links...')

const socialLinks = [
  { platform: 'twitter',  url: 'https://twitter.com/manaakhz',        label: 'Twitter'  },
  { platform: 'linkedin', url: 'https://linkedin.com/in/manaakhz',    label: 'LinkedIn' },
]

for (const link of socialLinks) {
  await postCollection('/social-links', link)
  console.log(`  ✅  ${link.platform}`)
}

// ─── 4. Contact Info (Single Type) ─────────────────────────────────────────

console.log('📝  Seeding ContactInfo...')

await post('/contact-info', {
  email: 'hello@manaakhz.com',
  phone: '+218 92 533 7531',
  location_ar: 'البيضاء، ليبيا',
  location_en: 'Al-Bayda, Libya',
})

console.log('✅  ContactInfo seeded')
console.log('')
console.log('🎉  All data seeded successfully!')
console.log('👉  Open http://localhost:1337/admin to verify')
console.log('⚠️   Remember to upload photos manually in the Strapi admin panel')
```

---

## خطوات التشغيل (أضفها في `docs/backend.md`)

```markdown
## Seed البيانات

### المتطلبات قبل التشغيل
1. Strapi يعمل على `http://localhost:1337`
2. أنشئ API Token في Strapi Admin:
   Settings → API Tokens → Create new token
   - Name: seed-script
   - Type: Full Access
   - نسخ التوكن

3. أضفه في `backend/.env`:
   STRAPI_SEED_TOKEN=paste_token_here

### تشغيل الـ Seed
\`\`\`bash
node backend/scripts/seed-about.mjs
\`\`\`

### بعد التشغيل
- تحقق من البيانات في: http://localhost:1337/admin
- ارفع الصور يدوياً في:
  - About → photo
  - كل Work Experience → image
```

---

## ملاحظات للـ AI

- `About` و `ContactInfo` هما Single Types → استخدم **PUT** لا POST
- `WorkExperience` و `SocialLink` هما Collection Types → استخدم **POST**
- الـ `memberships_ar/en` و `skills_ar/en` مخزّنة كـ JSON field في Strapi → مرّرها كـ `JSON.stringify(array)`
- لا تضف أي صور — الـ `photo` و `image` fields تُترك فارغة
- بعد الانتهاء: حدّث `_ai/TODO.md` → mark 3.2 ✅
- Git commit: `feat(backend): add seed script with full biography data`
