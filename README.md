# Webvisitenkarte

## Design
- 

## Installation
`npm install`

## NPM Befehle

### Start
`npm start` : Startet einen lokalen Live-Server mit Browser Autoload (alias für `npm run start`) 

### Build
`npm run build` : Generiert komprimierte CSS & JS Dateien  
`npm run build:css` : Generiert nur das komprimierte CSS  
`npm run build:js` : Generiert nur das komprimierte & unkomprimierte JS

### Entwicklung
`npm run dev` : Generiert Dateien und beobachtet (alias für `npm run watch`)  

### Sonstiges
`npm run js` : Generiert unkomprimietes JS  
`npm run js:minify` : Generiert komprimiertes JS
`npm run html:prettify` : Verschönert die HTML Struktur

---

## Weiterentwicklung
### Javascript
Ordner: `./src/js`  
_Maindatei: `./src/js/app.js`_  

- Weitere Bibliotheken oder Klassen über `import` oder `require` inkludieren

### CSS / SCSS
Ordner: `./src/scss`  
_Maindatei:`./src/scss/main.scss`_

- Neue Dateien mit einem Underscore `_` versehen, damit diese nicht zu einer neuen Datei kompiliert werden
- Boostrap Default-Werte können mittels `./src/scss/_varibales.scss` überschrieben werden.
- weitere Boostrap Components oder externe Ressourcen bestenfalls in der `./scss/main.scss` importieren

### HTML
Ordner: `./src/views`  
- Verwendung der [EJS Template Engine](https://ejs.co/)
- Aufteilung in Seiten (`pages`) und Komponenten (`partials`)

---

## Verwendete Bibliotheken
- bootstrap (v5.3)
- jQuery (v3.7)
- fancybox (v3.5.7)
