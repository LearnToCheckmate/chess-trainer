# chess-trainer

The app's name, its addresses, its maker and its email stand in one file, `app-settings.json`; a build writes them everywhere (`gates/app-settings.js`).

**The move to its own address changes two lines there:** `address` becomes what `nextAddress` says, and `formerAddress` becomes the address of today. From then on the app at the former address says that it has a new home and takes everybody's progress along (WB4: `gates/app-settings.js`, MOVING TO A NEW ADDRESS; the steps are `host/steps.html`). Until that day every link the app hands out opens at today's address, and gate 516 holds that.

**Support the app is off while its four links there are empty.** `support5`, `support10`, `support25` and `supportAnother` are payment links of Stripe, all four or none; with them one build turns on the row in the menu, the sheet, the line at the foot of the website and what the privacy and refunds pages say of it (`gates/app-settings.js`, SUPPORT THE APP, has what to set in Stripe; gate 638 holds both sides).
