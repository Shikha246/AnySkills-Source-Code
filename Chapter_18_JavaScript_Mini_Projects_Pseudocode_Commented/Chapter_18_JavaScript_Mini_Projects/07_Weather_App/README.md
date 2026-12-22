# Practical 7 – Weather App

## Concept demonstrated
Form handling, async/await, Fetch API, JSON data, API chaining, validation, conditions, error handling, and dynamic output.

## Files used
- `index.html`
- `style.css`
- `script.js`

## External service
This project uses Open-Meteo:
- Geocoding API converts the city name to latitude and longitude.
- Forecast API returns current weather data.
- No classroom API key is required for this example.

## How to run in VS Code
Because this practical makes web API requests, run it through a local server.

```bash
python -m http.server 5500
```

Windows alternative:
```bash
py -m http.server 5500
```

Then open:
```text
http://localhost:5500
```

You can also use the VS Code **Live Server** extension.

## What students should observe
- The first API call finds city coordinates.
- The second API call uses those coordinates to request current weather.
- `await` waits for each asynchronous result.
- Returned JSON is read and displayed in the DOM.
- Invalid cities and network errors are handled.

## Expected behavior
Searching `Bengaluru` should display the current temperature, apparent temperature, wind speed, and a readable weather condition when internet access is available.

## Important note
Live weather values change continuously, so the exact numbers will be different each time.


## Teaching Order
1. Open `PSEUDOCODE.md` first and explain the logic in plain English.
2. Open `script.js` and connect each pseudocode step to the commented JavaScript.
3. Run `index.html` and demonstrate the result.

## Extra File
- `PSEUDOCODE.md` – simple step-by-step logic before coding.
