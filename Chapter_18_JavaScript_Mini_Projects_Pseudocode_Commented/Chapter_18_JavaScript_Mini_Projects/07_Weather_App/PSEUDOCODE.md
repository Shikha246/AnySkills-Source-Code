# Pseudocode – Weather App

## Goal
Search for a city and show its current weather using an API.

## Steps
1. Find the form, city input, status text, and output fields.
2. When the form is submitted:
   - Stop the page from refreshing.
   - Read the city name.
   - If the city is empty, show a message and stop.
3. Call the geocoding API to find the city's latitude and longitude.
4. If the city is not found, show a message and stop.
5. Call the weather API using the latitude and longitude.
6. Read temperature, feels-like temperature, wind speed, and weather code.
7. Convert the weather code into simple text.
8. Show the weather information on the page.
9. If the API fails, show an easy-to-understand error message.

## Simple Logic
CITY name → FIND coordinates → GET weather → SHOW result
