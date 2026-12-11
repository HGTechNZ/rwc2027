# RWC 2027 predictions

Pick every game of Rugby World Cup 2027, from the pools to the final, then publish your bracket.

- `index.html`: everyone's published brackets and a tally of predicted champions
- `pick.html`: the picker (three pool rounds, standings, knockouts, publish)
- `view.html?id=…`: one person's published bracket
- `common.js`: fixtures (official schedule), pool and knockout logic, bracket drawing
- `db.js` + `config.js`: Firebase Firestore connection (paste your web config in `config.js`)
- `flags/`: flag icons from [flag-icons](https://github.com/lipis/flag-icons) (MIT)

Brackets are stored in the Firestore collection `brackets`. The security rules allow anyone to read and create, but nobody can edit or delete from the site; remove entries in the Firebase console.
