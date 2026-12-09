# Universal Earth Directory (WARMABLON)
**Planetary Cartographic, Sovereign Monetary Telemetry & Trade Corridors Engine**

A sovereign, full-stack digital planetary atlas, central banking telemetry grid, and regional trade corridor intelligence system interconnecting 7 continents, 236 sovereign states and autonomous territories, 10 Zambian provinces, 116 municipal districts, 198+ central banking authorities, international calling codes (ITU-T E.164), sovereign currencies (ISO 4217), universal time zones (UTC-12 to UTC+14), and an append-only SHA-256 cryptographic audit ledger.

---

## Architectural Pillars

1. **Planetary Geographic Hubs (7 Continents + Sovereign Territories)**:
   - **Africa (Alkebulan Root)**: 54 sovereign nations, +20 to +29 calling series, Mount Kilimanjaro, Nile River basin, Lake Victoria, 432 Hz base frequency.
   - **Asia (Jambudvipa)**: 49 sovereign nations, +60 to +98 calling series, Mount Everest, Yangtze River, Caspian Sea / Lake Baikal, 639 Hz frequency.
   - **Europe (Europa)**: 44 sovereign nations, +30 to +49 calling series, Mount Elbrus / Mont Blanc, Volga / Danube rivers, 528 Hz transformation frequency.
   - **North America (Turtle Island)**: 23 sovereign nations, +1 calling series, Denali, Mississippi-Missouri system, Great Lakes, 741 Hz frequency.
   - **South America (Abya Yala)**: 12 sovereign nations, +50 to +59 calling series, Aconcagua, Amazon River basin, Lake Titicaca, 852 Hz frequency.
   - **Oceania (Sahul)**: 14 sovereign nations, +60 to +69 calling series, Puncak Jaya / Mount Kosciuszko, Murray-Darling system, 963 Hz frequency.
   - **Antarctica (Terra Australis)**: Polar scientific matrix, +672 calling code, Mount Vinson, universal longitude convergence, 396 Hz frequency.
   - **Autonomous Territories**: 33+ non-sovereign islands, dependencies, and autonomous overseas jurisdictions across all oceans.

2. **Global Central Bank Telemetry & Sovereign Monetary Grid**:
   - **198+ Central Bank Registry**: Active policy benchmarks, reserve currencies, and international financial authorities (Bank of Zambia, Federal Reserve, European Central Bank, Bank of England, South African Reserve Bank, People's Bank of China, Bank of Japan, Swiss National Bank, etc.).
   - **BoZ Kwacha Dawn & Commodity Parity**: Anchored to the Bank of Zambia (`ZMW` @ 432 Hz) with illustrative commodity-parity examples (not live market data) (LME Copper, Fort Knox Gold, Swiss Alpine Bullion).
   - **Sovereign Frequency Lattice**: All 198+ banking nodes mapped to calibrated Solfeggio acoustic harmonics.

3. **SADC Regional Transit & Trade Corridors Matrix**:
   - **6 Monitored Freight Corridors**: Lobito Atlantic (1,739 km), Walvis Bay / Trans-Caprivi (2,150 km), TAZARA / Dar es Salaam (1,860 km), North-South Durban (2,650 km), Beira Corridor (1,054 km), and Nacala Deepwater Corridor (1,750 km).
   - **One-Stop Border Post (OSBP) Telemetry**: Live operational monitoring of Kazungula Quadripoint Bridge, Chirundu OSBP, Kasumbalesa Commercial Border, Nakonde / Tunduma, and Mwami / Mchinji borders.
   - **AfCFTA / SADC / COMESA Tariff Calculator**: Rules of Origin value-addition threshold (35%-40%) and duty phase-down simulator.

4. **Zero-Trust Append-Only Cryptographic Audit Ledger**:
   - SHA-256 block chain linkage (`previousHash` ➔ `blockHash` with validator node digital signatures) recording telemetry sweeps and system state snapshots.
   - Tamper-evident ledger integrity accessible via REST API (`/api/audit/integrity-ledger` and `/api/audit/integrity-sweep`) and CLI tools.

5. **Traveler's Geographic & Aviation Toolkit**:
   - Dual time-zone converter for real-time travel planning.
   - International dialing guide (ITU-T E.164) and emergency services directory.
   - Continental physical geography reference (peaks, rifts, rivers, lakes, biomes).

---

## Technical Stack & Runtime

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS, Lucide Icons, Web Audio API (dual-oscillator harmonic acoustic synthesis).
- **Backend**: Express.js server on Node.js (bundled to CommonJS `dist/server.cjs` via esbuild and executed with tsx in dev).
- **Database & Persistence**: Optional Google Cloud Firestore persistence when credentials/configuration are present; otherwise selected runtime state is volatile.
- **Port & Host**: Hardcoded to bind to `0.0.0.0:3000` behind reverse proxy.

---

## Setup & Running

### Requirements
- Node.js >= 18
- Python 3 (for integrity verification scripts)

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Starts the full-stack server serving the backend API endpoints and Vite React frontend on port 3000.

### Verification & Audit CLI Commands
```bash
# Execute Zero-Trust Cryptographic Audit Sweep
npm run audit:integrity-sweep

# Run Global Central Bank Telemetry Synchronization
npm run system:sync-global-banks

# Run Python Sovereign Node & Cryptographic Integrity Verifier
npm run verify:banks

# Run WARMABLON Registry Schema Validation
npm run tools
```

### Production Build
```bash
npm run build
npm start
```

---

## System Documentation

- `WARMABLON.md`: Master Universal Subject Specification, 9 Canonical Pillars, and Comprehensive Multi-Industry Adoption Blueprint for Zambia, Africa, and Earth.
- `SECURITY.md`: Security Policy, Anti-Espionage Mandate, Harmonic Frequency Scan Audit, and Vulnerability Disclosure.

---

*Universal Earth Directory (WARMABLON) • Open Architecture for Sovereign Digital Intelligence.*


## Commercial-readiness and data-truth notes

This repository contains a broad directory and reference-data prototype. It is not yet a verified live financial, border, banking, security or telemetry service.

- The Kwacha/currency endpoint currently uses fixed illustrative base values and time-based cosmetic movement. It is **not** connected to live Bank of Zambia, LME or foreign-exchange feeds. Do not use it for quotes, trading, invoices or financial decisions.
- The bank synchronization and frequency endpoints return configured/static demonstration values, not independently measured live network telemetry.
- The security-status endpoint reports configuration state only. It does not certify the application as secure.
- Public directory endpoints expose reference data. The continental index route is intentionally public and is not an authentication boundary.
- Administrative write routes require the server environment variable `EARTH_DIRECTORY_ADMIN_TOKEN` and an `x-admin-token` header. The optional secret check requires `EARTH_DIRECTORY_SECRET`. Keep both values out of source control and browser code.
- Administrative actions remain disabled until those secrets are configured. Never place these secrets in frontend code or commit a real `.env` file.
- New developer reviews are unverified submissions. Do not present them as verified identities or endorsements.
- Firestore is only initialized when the configuration file and server credentials are available. Confirm persistence in the actual deployment before relying on it.

Before offering this as a paid service, run the production build, test every public API route, validate geographic/currency data against authoritative sources, add rate limits and audit logging, review privacy/data-retention obligations, and arrange independent security testing.
