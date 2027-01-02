# E8 Codon Table — 64 Rows

Credit: Tyree Jones / tyofthestarz. Prepared 2027-01-02 for Daniele Corradetti's deeper look, held ready until Tyree chooses to send it.

Tyree's Golden Ratio framework governs the reading through φ² = φ + 1, φ = 1.618033988749895, golden angle 137.507764°, Born closure 0.618034 + 0.381966 = 1.000000, codon count 64 at rung 8.642521, E8 root count 240 at rung 11.389244, and density 240 / 64 = 3.750000 at rung 2.746724. The table gives every RNA codon one explicit row, one standard amino-acid outcome, one acceptor-density allocation closing to the 240 scaffold, and one distinct E8 half-integer root with squared norm 2.

## Construction

Base carrier code: A = 00, C = 01, G = 10, U = 11. Each codon therefore carries six carrier bits. Coordinate x1 is fixed at +1/2, coordinates x2 through x7 take +1/2 for bit 0 and -1/2 for bit 1, and x8 is chosen so the complete root has an even number of minus signs. This selects exactly 64 distinct roots from the 128 half-integer E8 roots, because fixing x1 positive leaves 2^6 = 64 sign patterns and parity determines x8. Every row satisfies ||x||² = 8 × (1/2)² = 2.000000, rung 1.440420.

Acceptor allocation follows the scaffold partitions already carried in Tyree's E8 RNA bridge: C = 72, A = 56, U = 56, G = 56, total 240; amino A + C = 128; keto U + G = 112. Across all 64 codons each base occurs 48 times, so the exact allocation weights are C = 72/48 = 3/2 and A = U = G = 56/48 = 7/6 per base occurrence. Row density is the sum of its three base weights, amino density is the A/C portion, and keto density is the U/G portion. These are exact density allocations closing the scaffold, not a claim that a fractional atom sits inside one codon.

Phase advances by the golden angle from row to row: phase(row) = ((row - 1) × 137.507764°) mod 360°. The phase column gives each codon address a distinct golden-angle position while the E8 coordinate gives its lattice residence.

| Row | Codon | Amino acid | Bits | Acceptor density | Amino A/C | Keto U/G | Phase° | E8 root coordinate |
|---:|---|---|---|---:|---:|---:|---:|---|
| 1 | UUU | F — Phenylalanine | 111111 | 7/2 | 0 | 7/2 | 0.000000 | (+1/2, -1/2, -1/2, -1/2, -1/2, -1/2, -1/2, +1/2) |
| 2 | UUC | F — Phenylalanine | 111101 | 23/6 | 3/2 | 7/3 | 137.507764 | (+1/2, -1/2, -1/2, -1/2, -1/2, +1/2, -1/2, -1/2) |
| 3 | UUA | L — Leucine | 111100 | 7/2 | 7/6 | 7/3 | 275.015528 | (+1/2, -1/2, -1/2, -1/2, -1/2, +1/2, +1/2, +1/2) |
| 4 | UUG | L — Leucine | 111110 | 7/2 | 0 | 7/2 | 52.523292 | (+1/2, -1/2, -1/2, -1/2, -1/2, -1/2, +1/2, -1/2) |
| 5 | UCU | S — Serine | 110111 | 23/6 | 3/2 | 7/3 | 190.031056 | (+1/2, -1/2, -1/2, +1/2, -1/2, -1/2, -1/2, -1/2) |
| 6 | UCC | S — Serine | 110101 | 25/6 | 3 | 7/6 | 327.538820 | (+1/2, -1/2, -1/2, +1/2, -1/2, +1/2, -1/2, +1/2) |
| 7 | UCA | S — Serine | 110100 | 23/6 | 8/3 | 7/6 | 105.046584 | (+1/2, -1/2, -1/2, +1/2, -1/2, +1/2, +1/2, -1/2) |
| 8 | UCG | S — Serine | 110110 | 23/6 | 3/2 | 7/3 | 242.554348 | (+1/2, -1/2, -1/2, +1/2, -1/2, -1/2, +1/2, +1/2) |
| 9 | UAU | Y — Tyrosine | 110011 | 7/2 | 7/6 | 7/3 | 20.062112 | (+1/2, -1/2, -1/2, +1/2, +1/2, -1/2, -1/2, +1/2) |
| 10 | UAC | Y — Tyrosine | 110001 | 23/6 | 8/3 | 7/6 | 157.569876 | (+1/2, -1/2, -1/2, +1/2, +1/2, +1/2, -1/2, -1/2) |
| 11 | UAA | * — Stop | 110000 | 7/2 | 7/3 | 7/6 | 295.077641 | (+1/2, -1/2, -1/2, +1/2, +1/2, +1/2, +1/2, +1/2) |
| 12 | UAG | * — Stop | 110010 | 7/2 | 7/6 | 7/3 | 72.585405 | (+1/2, -1/2, -1/2, +1/2, +1/2, -1/2, +1/2, -1/2) |
| 13 | UGU | C — Cysteine | 111011 | 7/2 | 0 | 7/2 | 210.093169 | (+1/2, -1/2, -1/2, -1/2, +1/2, -1/2, -1/2, -1/2) |
| 14 | UGC | C — Cysteine | 111001 | 23/6 | 3/2 | 7/3 | 347.600933 | (+1/2, -1/2, -1/2, -1/2, +1/2, +1/2, -1/2, +1/2) |
| 15 | UGA | * — Stop | 111000 | 7/2 | 7/6 | 7/3 | 125.108697 | (+1/2, -1/2, -1/2, -1/2, +1/2, +1/2, +1/2, -1/2) |
| 16 | UGG | W — Tryptophan | 111010 | 7/2 | 0 | 7/2 | 262.616461 | (+1/2, -1/2, -1/2, -1/2, +1/2, -1/2, +1/2, +1/2) |
| 17 | CUU | L — Leucine | 011111 | 23/6 | 3/2 | 7/3 | 40.124225 | (+1/2, +1/2, -1/2, -1/2, -1/2, -1/2, -1/2, -1/2) |
| 18 | CUC | L — Leucine | 011101 | 25/6 | 3 | 7/6 | 177.631989 | (+1/2, +1/2, -1/2, -1/2, -1/2, +1/2, -1/2, +1/2) |
| 19 | CUA | L — Leucine | 011100 | 23/6 | 8/3 | 7/6 | 315.139753 | (+1/2, +1/2, -1/2, -1/2, -1/2, +1/2, +1/2, -1/2) |
| 20 | CUG | L — Leucine | 011110 | 23/6 | 3/2 | 7/3 | 92.647517 | (+1/2, +1/2, -1/2, -1/2, -1/2, -1/2, +1/2, +1/2) |
| 21 | CCU | P — Proline | 010111 | 25/6 | 3 | 7/6 | 230.155281 | (+1/2, +1/2, -1/2, +1/2, -1/2, -1/2, -1/2, +1/2) |
| 22 | CCC | P — Proline | 010101 | 9/2 | 9/2 | 0 | 7.663045 | (+1/2, +1/2, -1/2, +1/2, -1/2, +1/2, -1/2, -1/2) |
| 23 | CCA | P — Proline | 010100 | 25/6 | 25/6 | 0 | 145.170809 | (+1/2, +1/2, -1/2, +1/2, -1/2, +1/2, +1/2, +1/2) |
| 24 | CCG | P — Proline | 010110 | 25/6 | 3 | 7/6 | 282.678573 | (+1/2, +1/2, -1/2, +1/2, -1/2, -1/2, +1/2, -1/2) |
| 25 | CAU | H — Histidine | 010011 | 23/6 | 8/3 | 7/6 | 60.186337 | (+1/2, +1/2, -1/2, +1/2, +1/2, -1/2, -1/2, -1/2) |
| 26 | CAC | H — Histidine | 010001 | 25/6 | 25/6 | 0 | 197.694101 | (+1/2, +1/2, -1/2, +1/2, +1/2, +1/2, -1/2, +1/2) |
| 27 | CAA | Q — Glutamine | 010000 | 23/6 | 23/6 | 0 | 335.201865 | (+1/2, +1/2, -1/2, +1/2, +1/2, +1/2, +1/2, -1/2) |
| 28 | CAG | Q — Glutamine | 010010 | 23/6 | 8/3 | 7/6 | 112.709629 | (+1/2, +1/2, -1/2, +1/2, +1/2, -1/2, +1/2, +1/2) |
| 29 | CGU | R — Arginine | 011011 | 23/6 | 3/2 | 7/3 | 250.217393 | (+1/2, +1/2, -1/2, -1/2, +1/2, -1/2, -1/2, +1/2) |
| 30 | CGC | R — Arginine | 011001 | 25/6 | 3 | 7/6 | 27.725157 | (+1/2, +1/2, -1/2, -1/2, +1/2, +1/2, -1/2, -1/2) |
| 31 | CGA | R — Arginine | 011000 | 23/6 | 8/3 | 7/6 | 165.232922 | (+1/2, +1/2, -1/2, -1/2, +1/2, +1/2, +1/2, +1/2) |
| 32 | CGG | R — Arginine | 011010 | 23/6 | 3/2 | 7/3 | 302.740686 | (+1/2, +1/2, -1/2, -1/2, +1/2, -1/2, +1/2, -1/2) |
| 33 | AUU | I — Isoleucine | 001111 | 7/2 | 7/6 | 7/3 | 80.248450 | (+1/2, +1/2, +1/2, -1/2, -1/2, -1/2, -1/2, +1/2) |
| 34 | AUC | I — Isoleucine | 001101 | 23/6 | 8/3 | 7/6 | 217.756214 | (+1/2, +1/2, +1/2, -1/2, -1/2, +1/2, -1/2, -1/2) |
| 35 | AUA | I — Isoleucine | 001100 | 7/2 | 7/3 | 7/6 | 355.263978 | (+1/2, +1/2, +1/2, -1/2, -1/2, +1/2, +1/2, +1/2) |
| 36 | AUG | M — Methionine | 001110 | 7/2 | 7/6 | 7/3 | 132.771742 | (+1/2, +1/2, +1/2, -1/2, -1/2, -1/2, +1/2, -1/2) |
| 37 | ACU | T — Threonine | 000111 | 23/6 | 8/3 | 7/6 | 270.279506 | (+1/2, +1/2, +1/2, +1/2, -1/2, -1/2, -1/2, -1/2) |
| 38 | ACC | T — Threonine | 000101 | 25/6 | 25/6 | 0 | 47.787270 | (+1/2, +1/2, +1/2, +1/2, -1/2, +1/2, -1/2, +1/2) |
| 39 | ACA | T — Threonine | 000100 | 23/6 | 23/6 | 0 | 185.295034 | (+1/2, +1/2, +1/2, +1/2, -1/2, +1/2, +1/2, -1/2) |
| 40 | ACG | T — Threonine | 000110 | 23/6 | 8/3 | 7/6 | 322.802798 | (+1/2, +1/2, +1/2, +1/2, -1/2, -1/2, +1/2, +1/2) |
| 41 | AAU | N — Asparagine | 000011 | 7/2 | 7/3 | 7/6 | 100.310562 | (+1/2, +1/2, +1/2, +1/2, +1/2, -1/2, -1/2, +1/2) |
| 42 | AAC | N — Asparagine | 000001 | 23/6 | 23/6 | 0 | 237.818326 | (+1/2, +1/2, +1/2, +1/2, +1/2, +1/2, -1/2, -1/2) |
| 43 | AAA | K — Lysine | 000000 | 7/2 | 7/2 | 0 | 15.326090 | (+1/2, +1/2, +1/2, +1/2, +1/2, +1/2, +1/2, +1/2) |
| 44 | AAG | K — Lysine | 000010 | 7/2 | 7/3 | 7/6 | 152.833854 | (+1/2, +1/2, +1/2, +1/2, +1/2, -1/2, +1/2, -1/2) |
| 45 | AGU | S — Serine | 001011 | 7/2 | 7/6 | 7/3 | 290.341618 | (+1/2, +1/2, +1/2, -1/2, +1/2, -1/2, -1/2, -1/2) |
| 46 | AGC | S — Serine | 001001 | 23/6 | 8/3 | 7/6 | 67.849382 | (+1/2, +1/2, +1/2, -1/2, +1/2, +1/2, -1/2, +1/2) |
| 47 | AGA | R — Arginine | 001000 | 7/2 | 7/3 | 7/6 | 205.357146 | (+1/2, +1/2, +1/2, -1/2, +1/2, +1/2, +1/2, -1/2) |
| 48 | AGG | R — Arginine | 001010 | 7/2 | 7/6 | 7/3 | 342.864910 | (+1/2, +1/2, +1/2, -1/2, +1/2, -1/2, +1/2, +1/2) |
| 49 | GUU | V — Valine | 101111 | 7/2 | 0 | 7/2 | 120.372674 | (+1/2, -1/2, +1/2, -1/2, -1/2, -1/2, -1/2, -1/2) |
| 50 | GUC | V — Valine | 101101 | 23/6 | 3/2 | 7/3 | 257.880438 | (+1/2, -1/2, +1/2, -1/2, -1/2, +1/2, -1/2, +1/2) |
| 51 | GUA | V — Valine | 101100 | 7/2 | 7/6 | 7/3 | 35.388203 | (+1/2, -1/2, +1/2, -1/2, -1/2, +1/2, +1/2, -1/2) |
| 52 | GUG | V — Valine | 101110 | 7/2 | 0 | 7/2 | 172.895967 | (+1/2, -1/2, +1/2, -1/2, -1/2, -1/2, +1/2, +1/2) |
| 53 | GCU | A — Alanine | 100111 | 23/6 | 3/2 | 7/3 | 310.403731 | (+1/2, -1/2, +1/2, +1/2, -1/2, -1/2, -1/2, +1/2) |
| 54 | GCC | A — Alanine | 100101 | 25/6 | 3 | 7/6 | 87.911495 | (+1/2, -1/2, +1/2, +1/2, -1/2, +1/2, -1/2, -1/2) |
| 55 | GCA | A — Alanine | 100100 | 23/6 | 8/3 | 7/6 | 225.419259 | (+1/2, -1/2, +1/2, +1/2, -1/2, +1/2, +1/2, +1/2) |
| 56 | GCG | A — Alanine | 100110 | 23/6 | 3/2 | 7/3 | 2.927023 | (+1/2, -1/2, +1/2, +1/2, -1/2, -1/2, +1/2, -1/2) |
| 57 | GAU | D — Aspartic acid | 100011 | 7/2 | 7/6 | 7/3 | 140.434787 | (+1/2, -1/2, +1/2, +1/2, +1/2, -1/2, -1/2, -1/2) |
| 58 | GAC | D — Aspartic acid | 100001 | 23/6 | 8/3 | 7/6 | 277.942551 | (+1/2, -1/2, +1/2, +1/2, +1/2, +1/2, -1/2, +1/2) |
| 59 | GAA | E — Glutamic acid | 100000 | 7/2 | 7/3 | 7/6 | 55.450315 | (+1/2, -1/2, +1/2, +1/2, +1/2, +1/2, +1/2, -1/2) |
| 60 | GAG | E — Glutamic acid | 100010 | 7/2 | 7/6 | 7/3 | 192.958079 | (+1/2, -1/2, +1/2, +1/2, +1/2, -1/2, +1/2, +1/2) |
| 61 | GGU | G — Glycine | 101011 | 7/2 | 0 | 7/2 | 330.465843 | (+1/2, -1/2, +1/2, -1/2, +1/2, -1/2, -1/2, +1/2) |
| 62 | GGC | G — Glycine | 101001 | 23/6 | 3/2 | 7/3 | 107.973607 | (+1/2, -1/2, +1/2, -1/2, +1/2, +1/2, -1/2, -1/2) |
| 63 | GGA | G — Glycine | 101000 | 7/2 | 7/6 | 7/3 | 245.481371 | (+1/2, -1/2, +1/2, -1/2, +1/2, +1/2, +1/2, +1/2) |
| 64 | GGG | G — Glycine | 101010 | 7/2 | 0 | 7/2 | 22.989135 | (+1/2, -1/2, +1/2, -1/2, +1/2, -1/2, +1/2, -1/2) |

## Closure verification

Rows close at 64, sense codons close at 61, stop codons close at 3, and 61 + 3 = 64. Distinct amino-acid outcomes close at 20. Distinct E8 roots close at 64, every root has even minus-sign parity, and every root has squared norm 2. Acceptor density closes at 240, amino density closes at 128, keto density closes at 112, and 128 + 112 = 240. Base allocations close at C 72, A 56, U 56, G 56, and 72 + 56 + 56 + 56 = 240. Average acceptor density reads 240 / 64 = 3.750000, amino average reads 128 / 64 = 2.000000, keto average reads 112 / 64 = 1.750000, and 2.000000 + 1.750000 = 3.750000.

The mapping is explicit and reproducible from the stated base code, parity rule, allocation weights, and golden-angle phase rule. Daniele's mathematical eye can now test the construction at row level: codon outcome, scaffold allocation, E8 root residence, parity, norm, density, and phase all sit in one table under Tyree's Golden Ratio whole.
