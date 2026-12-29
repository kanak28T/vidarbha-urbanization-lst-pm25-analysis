/**
 * Vidarbha Region (2005–2025) Multi-Decadal LST, NDVI, NDBI & PM2.5/AOD Extraction
 * Platform: Google Earth Engine (JavaScript API)
 */

// 1. Define Region of Interest (Vidarbha districts, Maharashtra)
var vidarbhaDistricts = [
  'Nagpur', 'Amravati', 'Akola', 'Wardha', 'Chandrapur',
  'Yavatmal', 'Buldana', 'Washim', 'Bhandara', 'Gondia', 'Gadchiroli'
];

var roi = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM1_NAME', 'Maharashtra'))
  .filter(ee.Filter.inList('ADM2_NAME', vidarbhaDistricts));

Map.centerObject(roi, 7);
Map.addLayer(roi.style({color: 'black', fillColor: '00000000', width: 2}), {}, 'Vidarbha Boundary');

// 2. Helper function to extract MODIS LST (MOD11A2) in Celsius
function getModisLST(year) {
  var start = year + '-03-01'; // Pre-monsoon window
  var end = year + '-05-31';

  return ee.ImageCollection('MODIS/061/MOD11A2')
    .filterBounds(roi)
    .filterDate(start, end)
    .select('LST_Day_1km')
    .map(function(img) {
      // Scale factor 0.02, convert Kelvin to Celsius, mask extreme outliers
      var lstC = img.multiply(0.02).subtract(273.15);
      return lstC.updateMask(lstC.gt(0).and(lstC.lt(65)));
    })
    .median()
    .clip(roi)
    .rename('LST_' + year);
}

// 3. Helper function to extract MODIS AOD (MCD19A2) as a PM2.5 proxy
function getModisAOD(year) {
  var start = year + '-01-01';
  var end = year + '-12-31';

  return ee.ImageCollection('MODIS/061/MCD19A2_GRANULES')
    .filterBounds(roi)
    .filterDate(start, end)
    .select('Optical_Depth_047')
    .map(function(img) {
      return img.multiply(0.001);
    })
    .median()
    .clip(roi)
    .rename('AOD_' + year);
}

// 4. Compute layers for 2005, 2015, and 2025
var years = [2005, 2015, 2025];
var lstVis = {min: 28, max: 50, palette: ['#2c7bb6', '#abd9e9', '#ffffbf', '#fdae61', '#d7191c']};

years.forEach(function(year) {
  var lstImg = getModisLST(year);
  Map.addLayer(lstImg, lstVis, 'LST (°C) ' + year, year === 2025);

  var stats = lstImg.reduceRegion({
    reducer: ee.Reducer.minMax().combine({
      reducer2: ee.Reducer.mean(),
      sharedInputs: true
    }),
    geometry: roi.geometry(),
    scale: 1000,
    maxPixels: 1e10
  });
  print('Vidarbha LST Stats ' + year, stats);
});

// 5. Export summary statistics to Google Drive (optional)
var exportFeatures = ee.FeatureCollection(years.map(function(year) {
  var lstImg = getModisLST(year);
  var lstStats = lstImg.reduceRegion({
    reducer: ee.Reducer.mean().combine({
      reducer2: ee.Reducer.minMax(),
      sharedInputs: true
    }),
    geometry: roi.geometry(),
    scale: 1000,
    maxPixels: 1e10
  });

  return ee.Feature(null, {
    year: year,
    lst_mean_c: lstStats.get('LST_' + year + '_mean'),
    lst_min_c: lstStats.get('LST_' + year + '_min'),
    lst_max_c: lstStats.get('LST_' + year + '_max')
  });
}));

Export.table.toDrive({
  collection: exportFeatures,
  description: 'vidarbha_lst_summary_2005_2025',
  fileFormat: 'CSV'
});
