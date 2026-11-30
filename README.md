# Wedding invitation

Open index.html in a browser, or use the VS Code Live Server extension. No installation or build is required.

## Personalize
Edit wedding-config.js to set names, ceremony date and time (this also drives the countdown), dinner party details, venue address, and Google Maps link. Use an ISO date with an explicit offset, for example 2027-02-14T10:30:00+05:30. Dates display in Asia/Kolkata by default.

Put your photos in assets/ (for example groom.jpg, bride.jpg, couple.jpg), then set groomPhoto, bridePhoto, and heroPhoto to those paths in wedding-config.js. The portrait illustrations are intentional placeholders. The hero is an illustrative stock wedding photograph, not the actual couple. Replace it before sending your invitation.

Until a date and map link are configured, the page shows announcement text and explains why calendar/directions are unavailable. The countdown never becomes negative. "Add wedding to calendar" adds the wedding (date to endDate, 12:10 PM – 12:40 PM) with a 2-hour reminder: iPhone/iPad open the Apple "Add to Calendar" sheet, Macs download a calendar file, and all other devices (Android, Windows, WhatsApp/Instagram browsers) open Google Calendar pre-filled so guests just tap Save.

## Share
Upload all files, including assets/, to any static hosting provider. The Share invitation button uses native device sharing or copies the hosted link. When opened directly from disk, it explains that a hosted URL is needed. This project has not been published.

## Design and dependencies
Responsive ivory-and-olive design with gentle scroll reveals, keyboard focus states, and reduced-motion support. No JavaScript libraries or backend. Google Fonts require internet access; system fonts are used if fonts cannot load. The illustrative Unsplash wedding photograph is saved locally as assets/wedding-hero.jpg. All portraits are local SVG placeholders.


## Celebration
When the countdown reaches the wedding time (20 December 2026, 12:10 PM IST), confetti poppers fire and a "The wedding has begun!" message appears. It shows every time the site is opened after that.
