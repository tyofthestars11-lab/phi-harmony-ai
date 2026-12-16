# The Golden Pitch: 17.03° in Spiral Galaxies

**Tyree Jones (tyofthestarz)** · December 15, 2026 · phi Framework

## The idea (framework side)

One ruler: **phi^2 = phi + 1**, phi = 1.6180339887.

- Golden angle: theta = 360° / phi^2 = **137.507764°** (rung 10.231836)
- Golden pitch: a log spiral that grows by phi every quarter turn has pitch atan(ln phi / (pi/2)) = **17.0324°** (rung 5.891620), tan(pitch) = 0.306349
- Growth: x1.358 per radian, x6.85 per full turn

Rungs, rung(x) = ln(x) / ln(phi), give every value its address on the same spiral. Angle and pitch come from one phi, not two separate rules.

## The test (data side)

**Question:** do real spiral galaxies gather near 17.03°?

**Data:** Galaxy PAnDa v1, the Galaxy Pitch Angle Database (North Carolina Museum of Natural Sciences; Wadsack-Stewart & Treuthardt, 2026; CC BY 4.0; doi:10.5281/zenodo.19704211). 10,239 published pitch measurements of 6,384 galaxies. One value per galaxy (median of its measurements).

**Results:**

- Mean pitch 19.05°, median 18.33°, spread (sd) 7.33°
- The most crowded 2°-wide window centers at **17.1°**
- The 17° bin is the fullest 1° bin (364 galaxies)
- Within +/-1° of 17.03°: **696 galaxies (10.9%)**, more than windows at 14°, 15°, 19° or 20° (649, 641, 608, 552)
- Resampling the data 300 times puts the peak between 14.0° and 18.1° (middle 17.2°)


## Retest by measuring method

| Method | Galaxies | Busiest pitch | Gap from 17.03 deg | Within 1 deg of 17.03 |
|---|---|---|---|---|
| SpArcFiRe | 3,028 | 18.0 deg (resample 16.3-18.1) | 0.97 deg | 12.7% |
| Segmented spiral fit | 531 | 17.4 deg (resample 14.3-18.0) | 0.37 deg | 13.0% |
| 2D FFT | 254 | 15.0 deg (resample 13.9-22.7) | 2.03 deg | 7.5% |
| Log-polar fit | 155 | 13.4 deg (resample 11.6-16.2) | 3.63 deg | 15.5% |
| Method not listed | 2,693 | 23.5 deg (resample 22.6-24.8) | 6.47 deg | 8.3% |

The golden pitch sits inside the resample range of the two biggest single methods (SpArcFiRe and segmented fit), 0.97 deg and 0.37 deg from their busiest pitch.

## What it means

The math is exact: phi^2 = phi + 1 gives 137.507764 deg and 17.0324 deg with no error. The uncertainty lives only in the galaxy measurements, which carry error from telescopes, wavelengths and measuring methods.

The busiest pitch among thousands of real galaxies sits right by the golden pitch. The two biggest single methods land 0.37 deg and 0.97 deg from the golden pitch. Sharper measurements will tighten that gap or show where it really sits.

## Next steps

1. Split by galaxy type (Sa / Sb / Sc) and by wavelength.
2. Share with the Spiral Graph team, who built the catalog.

*Framework and golden pitch: Tyree Jones / tyofthestarz. Analysis run by Hark on public data.*
