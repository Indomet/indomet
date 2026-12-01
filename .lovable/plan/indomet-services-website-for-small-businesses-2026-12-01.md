# Indomet — services website for small businesses

## Goal
A one-page site where small businesses can see what Indomet offers, see real work, and send a message. It's in English and Swedish, with a language switch in the top bar.

## Visual direction
Bold, playful style that fits the cartoon brand: warm cream background, deep ink text, one bright accent color (punchy orange/coral), chunky rounded cards with thick outlines and offset shadows, a big expressive headline font with a clean body font. Generated illustrations, no placeholder images.

## Page sections
1. Top bar: Indomet logo, links to the sections, EN / SV switch, "Get in touch" button.
2. Opening section: a headline like "Websites, cartoons and content for small businesses", a short pitch, two buttons (See work / Contact), and a cartoon-style illustration.
3. Services: four cards, each with a short description:
   - Websites for businesses
   - Cartoon / animation videos
   - Social media content
   - Logos & branding
   - TV menus (digital menu screens for restaurants and shops)
4. Featured work: the Mac's Gatukök restaurant website (macsgatukok.se) with a screenshot and a "Visit site" link. Next to it is the Color Match mobile game on Google Play (play.google.com/store/apps/details?id=com.indomet.colormatch), with a "Get it on Google Play" link. There's room to add more projects later.
5. Cartoons & socials: TikTok, YouTube and Instagram cards linking to @indomet_toons / @indomet. These show the animation work.
6. About: a short note that Indomet is run by a software engineer, so websites are fast, solid and built properly.
7. How it works: 3 steps (Tell me about your business → I make a proposal → We launch).
8. Contact form: name, email, business name (optional), service of interest, message. You get a thank-you confirmation after sending.
9. Footer: social links, copyright.

## Contact messages
Every message goes straight to tixgo.app@gmail.com through FormSubmit, a free form service. You don't need a database, keys or a paid plan, so it's safe to keep the code on GitHub. The first time someone submits, FormSubmit sends a one-time activation email to that inbox, and you need to click it.

## Technical details
- No Lovable Cloud. The form posts via fetch to FormSubmit's AJAX endpoint for tixgo.app@gmail.com, with zod validation and length limits, a honeypot field and _subject/_template fields. It shows success and error states.
- i18n: a simple dictionary (en/sv) with React context; the chosen language is kept in the URL search param `?lang=sv` so it can be shared. Default English.
- Single route `/` with anchors; per-route head() with title/description.
- Screenshot of macsgatukok.se saved as a project asset; hero/service illustrations generated.
- Prices are not shown (none given).
