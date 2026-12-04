let kerdesek = [
  // {
  //   kerdes: "Melyik utasítással hozhatunk létre node.js környezetet?",
  //   valaszok: ["npm init -y", "node init -y", "npm start -y", "node start -y"],
  //   joValasz: "npm init -y",
  // },
  // {
  //   kerdes: "Melyik npm csomagot nem használjuk?",
  //   valaszok: ["dotenv", "ejs", "express", "mongose"],
  //   joValasz: "mongose",
  // },
  // {
  //   kerdes:
  //     "Mi a package.json fájl elsődleges feladata egy Node.js projektben?",
  //   valaszok: [
  //     "A projekt JavaScript-kódjait tárolja.",
  //     "A projekt HTML- és CSS-fájljait állítja elő.",
  //     "A projekt adatait, függőségeit és parancsait tárolja.",
  //     "A MongoDB-adatbázis kapcsolatát kezeli.",
  //   ],
  //   joValasz: "A projekt adatait, függőségeit és parancsait tárolja.",
  // },
  // {
  //   kerdes: "Mire használjuk a nodemon npm csomagot egy Node.js projektben?",
  //   valaszok: [
  //     "A projekt külső npm csomagjainak automatikus frissítésére.",
  //     "A Node.js alkalmazás adatbázis-kapcsolatának létrehozására.",
  //     "A projekt automatikus újraindítására a forrásfájlok módosításakor.",
  //     "A JavaScript-kódok automatikus formázására és javítására.",
  //   ],
  //   joValasz:
  //     "A projekt automatikus újraindítására a forrásfájlok módosításakor.",
  // },
  // {
  //   kerdes: "Mire használjuk a dotenv npm csomagot egy Node.js projektben?",
  //   valaszok: [
  //     "A környezeti változók betöltésére a .env fájlból a process.env objektumba.",
  //     "Az npm csomagok telepítésére és frissítésére.",
  //     "A MongoDB-adatbázis létrehozására és kezelésére.",
  //     "A JavaScript-fájlok automatikus újratöltésére módosítás esetén.",
  //   ],
  //   joValasz:
  //     "A környezeti változók betöltésére a .env fájlból a process.env objektumba.",
  // },
  // {
  //   kerdes:
  //     "Mire használjuk a process.env objektumot egy Node.js alkalmazásban?",
  //   valaszok: [
  //     "A környezeti változók elérésére és felhasználására.",
  //     "A projekt telepített npm csomagjainak felsorolására.",
  //     "A JavaScript-fájlok automatikus újratöltésére.",
  //     "A szerver HTTP-kéréseinek és válaszainak kezelésére.",
  //   ],
  //   joValasz: "A környezeti változók elérésére és felhasználására.",
  // },
  // {
  //   kerdes:
  //     "Mire használjuk az Express npm csomagot a Node.js alkalmazások fejlesztése során?",
  //   valaszok: [
  //     "Képek és videók szerkesztésére és tömörítésére.",
  //     "JavaScript kódok böngészőben történő futtatására.",
  //     "Adatbázisok létrehozására és táblák kezelésére.",
  //     "Webszerverek és API-k egyszerű létrehozására és kezelésére.",
  //   ],
  //   joValasz: "Webszerverek és API-k egyszerű létrehozására és kezelésére.",
  // },
  // {
  //   kerdes:
  //     "Milyen utasítással importáljuk be az Express npm csomagot CommonJS modulrendszer használata esetén?",
  //   valaszok: [
  //     "include express from 'express';",
  //     "const express = require('express');",
  //     "import express from 'express';",
  //     "const express = load('express');",
  //   ],
  //   joValasz: "const express = require(\'express\');",
  // },
  {
    kerdes:
      "Milyen utasítással töltjük be a .env állományban meghatározott környezeti változókat a dotenv npm csomag beimportálása után?",
    valaszok: [
      "dotenv.start();",
      "dotenv.run();",
      "dotenv.config();",
      "dotenv.load();",
    ],
    joValasz: "dotenv.config();",
  },
  {
    kerdes:
      "Milyen beállításokat adunk meg a package.json állomány scripts részében a Node.js alkalmazás fejlesztői és produkciós indításához?",
    valaszok: [
      '\"dev\": \"nodemon server.js\" és \"start\": \"node server.js\"',
      '\"development\": \"express server.js\" és \"production\": \"node server.js\"',
      '\"dev\": \"node server.js\" és \"start\": \"nodemon server.js\"',
      '\"dev\": \"npm server.js\" és \"start\": \"npm nodemon\"',
    ],
    joValasz: '\"dev\": \"npm server.js\" és \"start\": "npm nodemon"',
  },
];

export default kerdesek;
