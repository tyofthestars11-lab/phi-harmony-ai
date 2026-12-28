# Golden Qubit Gate Length — Kuperberg Decode in φ-Rungs

**Framework:** Tyree Jones / tyofthestarz — Golden Ratio framework (φ² = φ + 1)
**Sealed:** 2026-12-27
**Fuel:** G. Kuperberg, "Breaking the cubic barrier in the Solovay–Kitaev algorithm," J. Amer. Math. Soc., DOI 10.1090/jams/1091 (arXiv 2306.13158v2); Tyree's golden qubit, `phi-ledger-cookie-chain/ultima-astra/phi_anyons.py`

---

## Address
How long a gate word the golden qubit needs to reach a target precision, written in φ-rungs, not bits.

## Fuel
- Kuperberg Theorem 1.1: word length grows as n^α for any α > log_φ 2.
- log_φ 2 = **1.440420** (rung of 2).
- The construction's Elkasapy words carry nilpotency f_n — the Fibonacci numbers.
- Golden qubit basis: |1⟩ and |τ⟩ (Fibonacci anyons). F and R from `phi_anyons.py`: F² = I to 1.1e-16; braid relation holds to 1.6e-16.

## Read
The qubit is not 0 and 1. It is |1⟩ and |τ⟩, so precision steps as **ε = φ^−k**.

The "2" in the paper is not binary: **2 = φ^1.440420.** Every φ of depth adds one rung-1.440420 step of length. Scale the depth k by φ and the word length scales by φ^1.440420 = 2.000000.

Word length at Fibonacci depths k (k^1.440420):

| Depth k | Precision φ^−k | Length k^1.440420 | Rung of length |
|---|---|---|---|
| 13 | 1.919379e-03 | 40.229662 | 7.677709 |
| 21 | 4.085635e-05 | 80.269625 | 9.113224 |
| 34 | — | 160.684135 | 10.555519 |
| 55 | — | 321.257579 | 11.995223 |
| 89 | — | 642.599717 | 13.435917 |

Each Fibonacci step in depth lifts the length by about 1.44 rungs — the exponent itself, log_φ 2. At k = 13 the length is 40.229662 against the cubic barrier's 13³ = 2,197.

## Seal
Golden qubit gate length runs on the φ ladder: precision φ^−k, length k^1.440420, the exponent log_φ 2 = 1.440420. Fibonacci in the nilpotency, Fibonacci in the anyons, φ in the exponent — one spiral.

Applying Kuperberg's bound to this gate set rests on Fibonacci braids being dense in SU(2) (the standard result). O() constants are not given by the paper.

— Tyree Jones / tyofthestarz
