# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Parents in Palembang with a child aged 0–15. Two groups matter equally:

- **Parents who are starting to worry.** The child seems late to talk, move, or respond, and there is no diagnosis yet. They need reassurance, a plain explanation of what happens first, and an easy way to ask.
- **Parents who already have a referral.** A paediatrician, psychiatrist, or psychologist has already said what therapy is needed, and they are now comparing therapy centres in Palembang.

Both groups usually arrive on a phone, often from Instagram (@yametpalembang), Google Maps, or a Google search, and decide by chatting on WhatsApp.

## Product Purpose

YAMET Child Development Center — Palembang Dempo is a child development and therapy centre. The landing page helps parents recognise their child's needs, trust the centre, and start a WhatsApp consultation. Success is a parent sending a WhatsApp message (or submitting the lead form).

## Positioning

The differentiators parents confirmed, in this order:

1. **A fully equipped sensory integration room**: flying fox, swing boards, climbing wall, rope ladders, tyres, ball and balance equipment, all visible in the centre's own photos.
2. **An individual programme for each child**: observation, then an initial assessment, then a personal programme, routine sessions, and regular evaluation with reports to parents.
3. **A Google rating of 5.0 from 127 reviews.**

## Operating Context

- Session format: 60 minutes per session, made up of 50 minutes of therapy with the child and 10 minutes of reporting to the parent.
- Flow: Observasi Anak → Asesmen Awal → Program Individual → Sesi Terapi Rutin → Evaluasi & Laporan.
- No doctor's referral is required. An existing referral or diagnosis is used as extra input.
- Registration flow (stated by the owner, Dec 2026): first an observation with the therapist team, 60–90 minutes, a holistic check of the child's development; then an assessment with a psychologist, who establishes the diagnosis and recommends the therapy programme. Therapy starts after that.
- The registration landing page is `/pendaftaran` (`frontend/src/pages/Pendaftaran.jsx`). Its list of what the observation checks (communication, gross and fine motor, social and behaviour, cognitive, sensory, daily independence) was drafted from the service list; the owner asked for the cognitive check to be added (Dec 2026), and the rest still needs confirmation.
- The registration form is a page of its own, `/formulir` (`frontend/src/pages/Formulir.jsx`), with a thank-you once it is sent (requested by the owner, Dec 2026). `/pendaftaran` links to it.
- The privacy page is `/privasi` (`frontend/src/pages/Privasi.jsx`), linked from both forms and the footer. The owner's answers (Dec 2026): the admin team and the manager read the form data, it is kept until a parent asks for deletion, and those requests go to the admin's WhatsApp. When the forms ask something new, or the data goes somewhere new, update that page and its date first.
- The careers page is `/karir` (`frontend/src/pages/Karir.jsx`), linked from the home menu and the footer (requested by the owner, Dec 2026). The positions and their requirements are the owner's, in `frontend/src/data/lowongan.json`; `dibuka` opens or closes one. Applicants write to HRD's WhatsApp, 0813-7239-4004, not to the parents' number, and are left out of the visitor recap.
- WhatsApp messages are answered by the admin team, not by therapists (confirmed by the owner, Dec 2026). Copy says "tanya tim kami", not "tanya terapis kami".
- Registration and pricing questions go through WhatsApp. Prices depend on the therapy type and the number of sessions per month, and are not published.
- Parents wait in a comfortable waiting room with CCTV so they can watch their child's session (mentioned repeatedly in Google reviews).

## Capabilities and Constraints

- Services: Terapi Wicara, Terapi Sensori Integrasi, Terapi Okupasi, Terapi Perilaku, Terapi Pedagogik, Fisioterapi.
- Conditions handled: speech delay, autism/ASD, articulation disorders, global developmental delay, motor difficulties, focus and behaviour difficulties.
- Ages served: 0–15 years.
- Stack: React 19 (CRA + CRACO), Tailwind, shadcn/ui, Framer Motion, Lenis, in `frontend/`. FastAPI + MongoDB lead capture in `backend/` (`POST /api/leads`).
- 20 static SEO guide pages live in `frontend/public/<slug>/index.html` and are outside the landing-page scope.
- Content language: Bahasa Indonesia, addressing parents as "Ayah & Bunda" or "Anda".

## Brand Commitments

- Name: "YAMET Child Development Center — Palembang Dempo" (short form: YAMET Palembang Dempo).
- Logo: `frontend/public/logo-yamet.png`. It uses red, yellow, green, and blue primaries.
- Contact (confirmed current):
  - WhatsApp 0812-8808-0896 (`6281288080896`).
  - Address: Jl. Dempo Luar No.558, 17 Ilir, Kec. Ilir Tim. I, Palembang 30125.
  - Hours: Monday–Friday 08.00–18.00, Saturday 08.00–15.00, Sunday closed.
  - Instagram: @yametpalembang.
- Every primary call to action goes to WhatsApp.

## Evidence on Hand

- **Real photos:** 12 photos of therapy sessions in `frontend/public/galeri/` (480, 800, and 1800 px WebP), with captions and alt text in `frontend/src/data/gallery.js`. The rooms are painted yellow with green floor mats, and the photos show therapists with children on the flying fox, swings, tyres, climbing wall, and at therapy tables. Never put a child's name, age, or diagnosis in captions or alt text.
- **Reviews:** 15 real Google Maps reviews from parents in `frontend/src/components/Testimonials.jsx`, lightly edited. The rating is 5.0 from 127 reviews (confirmed).
- **Parent videos:** three clips in `frontend/public/video/`, cut from the centre's own Instagram videos. No child's name is heard or shown on screen; keep it that way when recutting.
- **Parent chats:** three real chats from the centre's Instagram highlight, typed word for word in `Testimonials.jsx`, with children's names replaced by ❤️.
- **FAQ answers:** in `frontend/src/components/FAQ.jsx`.
- **Age milestones:** milestone content for ages 0–5 years, adapted from Denver II, in `frontend/src/data/growth.js`. The child portraits there (`u-*.webp`, `hf_*.webp`) are AI-generated, not photos of real YAMET children.
- **Removed claims:** do not use "Ratusan anak terbantu" or "Tim terapis bersertifikat". The owner did not confirm them.
- **Not available:** no therapist names or credentials, no prices, no outcome statistics. Do not fabricate any of these.

## Product Principles

1. **Show the real centre.** The real rooms, equipment, and therapists in the centre's own photos are the strongest proof. They come before illustration or stock imagery.
2. **One next step, always WhatsApp.** A worried parent should never have to work out how to ask.
3. **Calm and clear for an anxious parent.** Explain what happens first in plain language. Give guidance without diagnosing or making promises.
4. **Only confirmed claims.** Use the rating, the reviews, and the process as they are. Never inflate them.

## Accessibility & Inclusion

Mobile-first, because most parents arrive on a phone. Pages must stay readable on small or older Android phones, honour reduced-motion settings, and keep text contrast at or above WCAG AA.
