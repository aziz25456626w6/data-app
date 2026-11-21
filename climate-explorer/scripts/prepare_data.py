"""Build data/cities.csv (annual means) from Berkeley Earth's GlobalLandTemperaturesByCity.csv.

Usage: python scripts/prepare_data.py path/to/GlobalLandTemperaturesByCity.csv
Rules (documented subset): keep complete years only (12 monthly values), year >= 1850.
"""
import sys
import pandas as pd

src = sys.argv[1] if len(sys.argv) > 1 else "GlobalLandTemperaturesByCity.csv"
df = pd.read_csv(src, parse_dates=["dt"]).dropna(subset=["AverageTemperature"])
df["year"] = df["dt"].dt.year
df = df[df["year"] >= 1850]
g = df.groupby(["City", "Country", "year"])["AverageTemperature"].agg(["mean", "count"]).reset_index()
g = g[g["count"] == 12]
g = g.rename(columns={"City": "city", "Country": "country", "mean": "avg_temp"})
g["avg_temp"] = g["avg_temp"].round(3)
g[["city", "country", "year", "avg_temp"]].to_csv("data/cities.csv", index=False)
print(f"{g['city'].nunique()} cities, {len(g)} city-years written to data/cities.csv")
