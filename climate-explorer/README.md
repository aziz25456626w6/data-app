# Climate Explorer

Interactive app on the **Berkeley Earth** city temperature dataset. Question: *is my city warming, and how fast?*

## Run
```bash
npm start            # or: python3 -m http.server 8080
# open http://localhost:8080
npm test             # unit tests of the calculations
```
ES modules need a local server; opening index.html directly will not work.

## Use the real data
1. Download `GlobalLandTemperaturesByCity.csv` from the Berkeley Earth dataset on Kaggle (check its terms).
2. `pip install pandas && python scripts/prepare_data.py GlobalLandTemperaturesByCity.csv`
3. Reload the page: the demo banner disappears.

Without step 2 the app uses `data/sample_cities.csv`, which is **synthetic** and only for demo/testing.

## Structure
| File | Role |
|---|---|
| index.html, css/styles.css | page and styling |
| js/main.js | state and wiring |
| js/dataLoader.js | CSV loading and grouping |
| js/stats.js | trend, anomaly, summary (tested) |
| js/charts.js | canvas chart |
| js/ui.js | KPIs, ranking, quality, export |
| js/definitions.js | metric definitions |
| scripts/prepare_data.py | reproducible data subset |
| tests/stats.test.js | calculation checks |

## Team checklist (brief)
Both members commit on branches, open PRs, review each other. Each must be able to explain: the dataset, the trend calculation (`js/stats.js`), and one design choice.
