# chess-trainer

The app's name, its addresses, its maker and its email stand in one file, `app-settings.json`; a build writes them everywhere (`gates/app-settings.js`).

**The move to its own address changes two lines there:** `address` becomes what `nextAddress` says, and `formerAddress` becomes the address of today. From then on the app at the former address says that it has a new home and takes everybody's progress along (WB4: `gates/app-settings.js`, MOVING TO A NEW ADDRESS; the steps are `host/steps.html`). Until that day every link the app hands out opens at today's address, and gate 516 holds that.
