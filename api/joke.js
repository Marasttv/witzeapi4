import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const response = await fetch("https://witzapi.de/api/joke");
    const data = await response.json();

    // Falls ein Witz im Array vorhanden ist, sende nur den Text zurück
    if (Array.isArray(data) && data.length > 0 && data[0].text) {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.status(200).send(data[0].text);
    } else {
      res.status(200).send("Kein Witz gefunden 😅");
    }
  } catch (error) {
    console.error("Fehler beim Abrufen des Witzes:", error);
    res.status(500).send("Fehler beim Abrufen des Witzes 😅");
  }
}
