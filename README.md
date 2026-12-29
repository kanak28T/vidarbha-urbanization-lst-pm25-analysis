# 🌆 Dual-Impact Analysis of Urbanization: LST & PM2.5 in Vidarbha (2005–2025)

A spatio-temporal remote sensing and statistical study evaluating how 20 years of urban expansion have influenced **Land Surface Temperature (LST)** and **fine particulate matter (PM2.5)** across the **Vidarbha region of Maharashtra, India**.

By combining multi-decadal satellite observations (2005, 2015, and 2025) on Google Earth Engine (GEE) with spatial visualization and correlation analysis, this project quantifies the intensifying **Urban Heat Island (UHI)** effect alongside rising regional air pollution.

---

## Key Features
- **Multi-Decadal Thermal Mapping (2005–2025):** Extracts and compares regional LST patterns using Landsat thermal bands and MODIS (`MOD11A2`) 8-day composite products.
- **Particulate Pollution Tracking:** Monitors spatio-temporal variations in surface PM2.5 using satellite-derived aerosol and air-quality datasets (`MODIS AOD`, `CAMS`/`Sentinel-5P` precursors).
- **LULC Change Detection:** Classifies Land Use / Land Cover into vegetation, built-up areas, water bodies, and barren land using Landsat reflectance data and spectral indices (`NDVI`, `NDBI`).
- **Cross-Domain Correlation Analysis:** Evaluates statistical relationships (Pearson / Spearman correlation) between urbanization intensity, LST anomalies, and PM2.5 concentrations across Vidarbha districts.

---

## 🛠️ Tech Stack & Datasets
- **Platforms & Tools:** Google Earth Engine (GEE), Python (`pandas`, `numpy`, `matplotlib`, `seaborn`), QGIS / ArcGIS, MS Excel
- **Land Surface Temperature (LST):** Landsat 5/7/8/9 Thermal Bands & MODIS `MOD11A2` (1 km, 8-day composite)
- **Air Quality (PM2.5 & AOD):** Satellite Aerosol Optical Depth (`MODIS AOD`) & CAMS global reanalysis / atmospheric composition datasets
- **Land Use / Land Cover (LULC):** Landsat Surface Reflectance with supervised classification & spectral indices (`NDVI`, `NDBI`)
- **Study Area:** Vidarbha Region, Maharashtra, India (major urban centres including Nagpur, Amravati, Akola, Chandrapur, and Wardha)

---

## Project Structure
```text
vidarbha-urbanization-lst-pm25-analysis/
├── README.md
├── src/
│   ├── 01_gee_lst_lulc_extraction.js
│   └── 02_correlation_and_visualization.py
├── results/
│   └── vidarbha_lst_pm25_summary.csv
└── docs/
    └── architecture_and_methodology.md
```

- `src/` - Contains GEE JavaScript extraction scripts and Python post-processing / plotting scripts.
- `results/` - Holds summary statistics CSVs for LST, PM2.5, and LULC across 2005, 2015, and 2025.
- `docs/` - Detailed methodology, workflow diagram, and data-cleaning notes.

---

## 💡 Key Data Insights (2005–2025)
- **Rising Thermal Stress:** Urbanized zones across Vidarbha show a steady upward shift in maximum and mean LST over the 20-year window, strongly aligned with built-up expansion in Nagpur and surrounding industrial hubs.
- **Vegetation Loss vs. Built-Up Growth:** LULC transitions from agricultural/vegetative cover to impervious surfaces consistently correlate with localized heat hotspots.
- **PM2.5 Concentration Trends:** High-density urban and industrial corridors exhibit elevated PM2.5 readings relative to rural baselines, highlighting the compounding environmental burden of unplanned urban growth.

*(Summary figures are available in `results/vidarbha_lst_pm25_summary.csv`.)*

---

## How to Run
1. Open the [Google Earth Engine Code Editor](https://code.earthengine.google.com/).
2. Load and run `src/01_gee_lst_lulc_extraction.js` to extract LST, NDVI/NDBI, and LULC composites for 2005, 2015, and 2025 over the Vidarbha ROI.
3. Export the resulting summary CSVs to `results/`.
4. Run the Python analysis script:
   ```bash
   pip install pandas numpy matplotlib seaborn
   python src/02_correlation_and_visualization.py
   ```

---

## References
- Full literature survey, model comparisons (RF, XGBoost, CNN/LSTM for PM2.5 and LST), and citations are documented in `docs/architecture_and_methodology.md`.
