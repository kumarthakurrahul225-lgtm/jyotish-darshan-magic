# Cosmic Whisperer

Create a stunning, production-grade Astrology Website as a single HTML file with embedded CSS and JavaScript. Here are the complete requirements:

---

## 🌟 BRAND & IDENTITY
- Website Name: "Jyotish Darshan" (or suggest a mystical Hindi/Sanskrit name)
- Astrologer: Pandit [YOUR NAME]
- Email: yourmail@gmail.com
- Phone/WhatsApp: +91-XXXXXXXXXX
- Tagline: "Jahan Sitare Baat Karte Hain" (Where Stars Speak)

---

## 🎨 DESIGN AESTHETIC
- Theme: Dark luxurious mystical — deep navy/black background with gold (#FFD700) and crimson accents
- Use Google Fonts: 'Cinzel' for headings (regal, mystical), 'Lora' for body text
- Add: animated starfield background (CSS/JS twinkling stars)
- Floating zodiac wheel animation in the hero section
- Gold shimmer/glow effects on headings
- Glassmorphism cards for services
- Fully responsive (mobile-first)

---

## 📄 SECTIONS TO INCLUDE

### 1. HERO SECTION
- Full-screen with animated starfield
- Large mystical heading with gold glow
- Tagline subtitle
- CTA Button: "Book Consultation" → scrolls to contact
- Floating animated kundali/zodiac circle

### 2. ABOUT SECTION
- Short intro about the astrologer (placeholder text)
- 15+ years experience badge
- Trust indicators: 10,000+ consultations, 98% accuracy, etc.

### 3. SERVICES SECTION (Glassmorphism cards)
- Kundali / Birth Chart Analysis — ₹500
- Love & Marriage Compatibility — ₹700
- Career & Finance Guidance — ₹600
- Vastu Shastra Consultation — ₹800
- Numerology Reading — ₹400
- Prashna Kundali (Urgent Query) — ₹300
Each card: icon (emoji or SVG), title, short description, price badge, "Book Now" button

### 4. HOW IT WORKS (3 steps)
- Step 1: Fill the form / Login
- Step 2: Get instant WhatsApp confirmation
- Step 3: Receive personalized reading

### 5. TESTIMONIALS SECTION
- 3-4 fake but realistic testimonials with star ratings
- Names like: Priya Sharma, Rahul Verma, Anita Gupta
- Carousel/slider effect

### 6. FAQ SECTION (accordion/collapsible)
- Is astrology accurate?
- How long does a reading take?
- What details do I need to provide?
- Can I consult online?

### 7. CONTACT SECTION
- Display email: er.nks8@gmail.com (clickable mailto link)
- Display WhatsApp: +91-7493010189 (clickable wa.me link)
- Embedded Google Maps placeholder (static iframe placeholder)

---

## 🔐 LOGIN / REGISTRATION MODAL SYSTEM

Create a Login/Register popup modal with:
- Fields: Full Name, Email, Phone Number, Date of Birth, City of Birth
- On successful "Login/Register" button click:
  1. Show a success toast: "Welcome! Our team will contact you shortly on WhatsApp."
  2. AUTO-TRIGGER WhatsApp message to the astrologer's number

### AUTO WHATSAPP MESSAGE SYSTEM:
When user submits the login/register form, automatically open:
https://wa.me/917493010189text=🌟 New Consultation Request!
👤 Name: [User's Name]
📧 Email: [User's Email]
📱 Phone: [User's Phone]
🎂 Date of Birth: [User's DOB]
🏙️ City: [User's City]
💰 Please share your consultation fees and available slots.
— Sent from Jyotish Darshan Website
Use JavaScript `window.open(whatsappURL, '_blank')` to trigger this automatically on form submit.

Also show the user a stylized "Fees Information" card popup right after login:
╔══════════════════════════╗
║  💫 OUR CONSULTATION FEES ║
╠══════════════════════════╣
║ 🔮 Kundali Reading  ₹500 ║
║ 💕 Love Match       ₹700 ║
║ 💼 Career Guide     ₹600 ║
║ 🏠 Vastu           ₹800 ║
║ 🔢 Numerology      ₹400 ║
║ ❓ Prashna Kundali  ₹300 ║
╚══════════════════════════╝
📞 Pay via UPI / Bank Transfer
✅ Confirmation on WhatsApp

---

## ⭐ BONUS FEATURES TO ADD

1. **Free Kundali Preview Tool**: Simple form — enter name + DOB + time + city → show a fake "loading stars..." animation → then display a beautiful placeholder Kundali card with their sun sign, moon sign, and a random inspirational astrology prediction (hardcoded responses based on day of week or random array)

2. **Daily Horoscope Widget**: Show today's horoscope for all 12 zodiac signs in a tabbed interface (hardcoded weekly content, rotate by current day)

3. **Floating WhatsApp Button**: Fixed bottom-right corner — gold pulsing WhatsApp icon — links directly to wa.me chat

4. **Cookie Consent Banner**: Simple GDPR-style banner at bottom

5. **Scroll Progress Bar**: Gold thin bar at top that fills as user scrolls

6. **Back to Top Button**: Appears after scrolling 300px

7. **Live Visitor Counter**: Fake but realistic counter showing "127 people viewing right now" (random number between 80–200, updates every 10 seconds)

---

## 💻 TECHNICAL REQUIREMENTS
- Single .html file (all CSS + JS embedded)
- No external frameworks (pure HTML/CSS/JS only)
- Use Google Fonts via CDN link
- Mobile responsive with hamburger menu
- Smooth scroll behavior
- All WhatsApp links use wa.me format
- All phone numbers clickable on mobile (tel: links)
- Fast loading, no unnecessary dependencies

---

Make the design UNFORGETTABLE — something a user lands on and immediately feels the mystical, trustworthy energy of a real astrologer. Avoid generic templates. Make it feel premium and spiritual.

📌

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://jyotish-darshan-magic.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f655ed2c-5155-45ae-8181-4a61ab73ee8d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
