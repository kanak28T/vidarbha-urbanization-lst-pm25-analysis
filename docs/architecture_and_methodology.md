# Architecture & Methodology

## 1. Study Area
The study covers the **Vidarbha region** of eastern Maharashtra, India—spanning 11 districts: **Nagpur, Amravati, Akola, Wardha, Chandrapur, Yavatmal, Buldana, Washim, Bhandara, Gondia, and Gadchiroli**.

Over the 20-year window (**2005–2025**), rapid urban expansion, industrialization, and agricultural-to-built-up land conversion have made this region highly susceptible to both **Urban Heat Island (UHI)** intensification and elevated **fine particulate matter (PM2.5)**.

---

## 2. System Architecture & Workflow Pipeline

```text
Satellite Datasets (Landsat 5/7/8/9, MODIS MOD11A2, MCD19A2 AOD, CAMS)
                                  |
                                  v
              Google Earth Engine (GEE) Preprocessing
         (Cloud masking, ROI clipping, resampling, unit conversion)
                                  |
                                  v
                Feature & Spectral Index Extraction
          (LST in °C, NDVI, NDBI, LULC classes, AOD/PM2.5)
                                  |
                                  v
              Export Summary Tables & Spatial Rasters
               (CSV to results/ & GeoTIFF to QGIS/ArcGIS)
                                  |
                                  v
         Statistical Analysis & Visualization (Python / QGIS)
       (Pearson/Spearman correlation, trend plots, hotspot maps)
```

---

## 3. Datasets & Preprocessing

| Variable | Source / Product | Resolution | Key Preprocessing Steps |
| :--- | :--- | :--- | :--- |
| **Land Surface Temperature (LST)** | MODIS `MOD11A2` & Landsat 5/7/8/9 Thermal Bands | 1 km (8-day) / 30–100 m | Scale factor `× 0.02`, Kelvin to Celsius (`− 273.15`), cloud masking, outlier filtering (`0–65 °C`) |
| **Air Quality (PM2.5 / AOD)** | MODIS `MCD19A2` (MAIAC AOD) & CAMS Global Reanalysis | 1 km (daily) / Grid | Aerosol scale factor `× 0.001`, annual/seasonal median compositing, clipped to Vidarbha ROI |
| **Vegetation & Built-up Indices** | Landsat Surface Reflectance (`NIR`, `Red`, `SWIR`) | 30 m | Cloud/shadow masking (`QA_PIXEL`), spectral index calculation, temporal compositing |
| **LULC Classification** | Landsat Surface Reflectance | 30 m | Supervised classification into Vegetation, Built-up, Water Bodies, and Barren/Agricultural Land |
| **Administrative Boundaries** | FAO GAUL Level-2 (India / Maharashtra) | Vector | Filtered to the 11 Vidarbha districts |

---

## 4. Core Equations & Spectral Indices

**A. Land Surface Temperature (MODIS `MOD11A2`)**
```text
LST (°C) = (DN * 0.02) - 273.15
```

**B. Normalized Difference Vegetation Index (NDVI)**
Monitors vegetation health and canopy cover loss:
```text
NDVI = (NIR - Red) / (NIR + Red)
```

**C. Normalized Difference Built-up Index (NDBI)**
Highlights impervious urban surfaces and infrastructure growth:
```text
NDBI = (SWIR - NIR) / (SWIR + NIR)
```

**D. Statistical Correlation**
To quantify the dual impact of urbanization on both thermal stress and air quality, Pearson correlation (`r`) is computed across `built_up_share_pct`, `vegetation_share_pct`, `mean_lst_c`, and `mean_pm25_ugm3` using `pandas.DataFrame.corr()`.

---

## 5. Implementation Structure

### `src/01_gee_lst_lulc_extraction.js` (Google Earth Engine)
- Defines the 11-district Vidarbha ROI from `FAO/GAUL/2015/level2`.
- Extracts pre-monsoon (March–May) median LST composites for **2005, 2015, and 2025**.
- Computes annual median `MCD19A2` AOD as a PM2.5 proxy.
- Calculates regional `min`, `max`, and `mean` statistics and exports a CSV summary table to Google Drive.

### `src/02_correlation_and_visualization.py` (Python)
- Reads `results/vidarbha_lst_pm25_summary.csv`.
- Computes and saves the correlation heatmap (`results/correlation_heatmap.png`).
- Generates a dual-axis temporal trend chart comparing Mean LST (°C) and Mean PM2.5 (µg/m³) (`results/lst_pm25_trend.png`).

---

## 6. Model Review Summary (Literature Survey)
- **Tree-Based ML (Random Forest, XGBoost):** Strong baseline accuracy for tabular AOD-to-PM2.5 conversion and LULC classification with low compute overhead.
- **Deep Learning (CNN / LSTM):** Better suited for capturing non-linear spatial textures and temporal lag effects when dense ground-station data is available.
- **Remote Sensing Index-Based Analysis (Used Here):** Best suited for multi-decadal regional comparisons (2005–2025) where continuous ground sensor coverage is sparse.

---

## 7. Data Notes, Limitations & Known Artifacts
- **2005 Minimum LST Artifact:** Unmasked early thermal composites (e.g., Landsat 5 / MODIS 2005) can contain extreme negative outlier values (such as `-123.15 °C`) caused by residual cloud contamination or fill/no-data pixels. The GEE script applies an explicit mask (`lstC.gt(0).and(lstC.lt(65))`) prior to computing regional statistics.
- **Proxy vs. Ground Measurements:** Satellite AOD and CAMS reanalysis provide complete spatial coverage across Vidarbha, though localized street-level PM2.5 spikes may differ from CPCB ground-monitoring stations.
- **Seasonal Variability:** LST extraction uses the pre-monsoon window (March–May) to minimize cloud cover and capture peak urban thermal stress.

---

## 8. Future Scope
- Integrating ground-station air quality data (CPCB) for localized PM2.5 calibration.
- Downscaling regional insights into actionable, tehsil-level afforestation and urban cooling plans—implemented in the follow-up project, **Strategic Afforestation Decision Support System (Nagpur District)** (`nagpur-urban-heat-afforestation-dss`).
