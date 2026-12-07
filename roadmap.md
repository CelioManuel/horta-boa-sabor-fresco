# Horta Boa roadmap

- [ ] Add Contactos navigation and page with a form addressed to geral@hortaboa.com, public phone +258 845 630 988, three provided map links and Facebook Like plugin.
- [ ] Require customers to accept linked Terms and Conditions before checkout can be submitted.
- [ ] Show the legal documents from the supplied files and add a shared footer with their links and the 2026 copyright line on every page.

- [x] Add direct quantity entry in product details, variants and basket; 13 tests passed and shared basket/input verified in a browser on desktop/mobile.
- [x] Show the complete, larger logo on the loading screen; desktop/mobile screenshots verified without cropping.
- [ ] Verify quantity selection with real catalogue data through the complete app (blocked by existing Nitro preview startup error resolving /persist/node_modules/nitro/dist/runtime/internal/vite/dev-entry.mjs; isolated component checks passed).

- [x] Correct onion classification to Vegetais across catalogue, filters, detail, variants and admin reads/saves; six tests passed and 15 real catalogue variants verified (all out of stock).
- [x] Check HTTPS on both public domains: valid HTTPS, HTTP redirects and secure browser contexts; no insecure home resources observed.
- [ ] Identify the user's specific Not secure warning (awaiting screenshot with full address).
- [ ] Deploy this onion category correction to the user's own server (requires server access or user installation).

- [x] Remove baskets from produce size photos and restore original golden onion colours across catalogue and variants; browser verified

- [x] Match red potato shape/colour to uploaded reference and apply size photos to Products and product detail; verified catalogue, detail and family photos in browser

- [x] Restrict operator-only accounts to their panel, including direct navigation and login
- [x] Group family variants by small, medium and large sizes and vary category photos (batata branca/vermelha and cebola)
- [x] Test real variant selection, basket read-back, image loading and controlled operator-role redirects through the UI; 19 tests passed
- [ ] Validate with a real operator session (no active operator auth account exists in the available test backend)

- [x] Restore the original home product selection and show family variants in a product-detail-style page; verify navigation and basket.

- [x] Keep home appearance and add a complete visible product catalogue with produce variants
- [x] Allow password visibility everywhere and remove promotional checkout codes
- [x] Add secure administrator account creation, profile editing and role management
- [x] Verify catalogue, passwords, account creation and profile/role updates through the UI (confirmation email delivery failed; pending account remains intact)
- [ ] Apply updated app, server-only environment settings and admin profile migration to the user's own server (requires access to that server)

- [x] Recreate the SAM customer shopping flow for horticultural products
- [x] Add Horta Boa branding, produce imagery and responsive navigation
- [x] Add independent Cloud data, roles and access rules
- [x] Add customer account, cart, checkout and order history
- [x] Add operator and administration views
- [x] Verify the live preview on desktop and mobile
- [x] Import the client's 146-item catalogue (hidden by default) with photos
- [x] Complete customer, operator, admin and support pages
- [x] Make all new deliveries free and verify totals
- [x] Add mobile registration, SMS confirmation and password login (UI and validation tested; real SMS blocked below)
- [x] Prepare a Docker server installation package and database migration instructions (installation and restore require the destination server)
- [ ] Activate and verify SMS delivery (requires Turbohost SMS settings)
- [ ] Connect hortaboa.co.mz (requires hosting destination and DNS setup)

- [ ] Email e SMS via Turbohost no servidor próprio (aguarda dados SMTP e user_token SMS da Turbohost)
