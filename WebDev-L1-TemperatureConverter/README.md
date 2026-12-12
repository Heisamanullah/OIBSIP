# Temperature Converter

**Oasis Infobyte SIP · Web Development & Designing · Level 1 · Task 3**
Intern: Muhammad Amanullah Mansoor

An interactive web tool that converts a temperature between **Celsius, Fahrenheit and Kelvin**. It checks the input as you type and refuses impossible values. It's built with **HTML5, CSS3 and vanilla JavaScript**.

## Live preview
Open `index.html` in any browser, or enable GitHub Pages for this repository.

## Features (task checklist)
| Requirement | Implementation |
|---|---|
| Numeric input with validation | Text input checked against a numeric regex; empty or non-numeric input shows an error message |
| Input unit selector | Radio buttons for °C / °F / K |
| All output units shown together | Results panel shows Celsius, Fahrenheit and Kelvin at once |
| Convert button | Triggers conversion on click (and on Enter) |
| Result display with unit labels | Each value is labelled and suffixed with its unit symbol |
| Absolute zero handling | Values below −273.15 °C / −459.67 °F / 0 K show a friendly error |
| Clean, centred UI | Centred card layout with clear labels |

## Conversion formulas
- °C → °F: `F = C × 9/5 + 32`
- °F → °C: `C = (F − 32) × 5/9`
- °C → K: `K = C + 273.15`
- K → °C: `C = K − 273.15`

The input is first converted to Celsius, then to every other unit. Results are rounded to 2 decimal places.

## Test cases
| Input | Expected output |
|---|---|
| `100` °C | 212 °F, 373.15 K |
| `32` °F | 0 °C, 273.15 K |
| `0` K | −273.15 °C, −459.67 °F |
| `-300` °C | Error: below absolute zero |
| `abc` | Error: not a valid number |
| *(empty)* | Error: please enter a value |

## File structure
```
WebDev-L1-TemperatureConverter/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
```

## Tech stack
HTML5 · CSS3 · JavaScript (ES6, `addEventListener`, no libraries)
