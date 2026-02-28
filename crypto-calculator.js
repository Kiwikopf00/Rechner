/**
 * Berechnet die Positionsgröße und prozentuale Ziele für einen Krypto-Trade.
 * 
 * @param {number} risk - Der Risikobetrag in Fiat (z.B. USD).
 * @param {number} entry - Der Einstiegspreis der Kryptowährung.
 * @param {number} sl - Der Stop-Loss Preis.
 * @returns {object|null} Ein Objekt mit den Ergebnissen oder null bei ungültigen Eingaben.
 */
function calculateCryptoPosition(risk, entry, sl) {
    // Validierung der Eingaben
    if (isNaN(risk) || isNaN(entry) || isNaN(sl) || entry <= 0 || sl <= 0 || risk <= 0 || entry === sl) {
        return null;
    }

    // Preisdifferenz zwischen Entry und Stop-Loss
    const diff = Math.abs(entry - sl);
    
    // Lot-Größe = Risiko / |Entry - SL|
    const lotSize = risk / diff;
    
    // Stop-Loss in % = (|Entry - SL| / Entry) * 100
    const slPercent = (diff / entry) * 100;
    
    // Take-Profit in % (für 2:1 Chance-Risiko-Verhältnis)
    const tpPercent = slPercent * 2;

    return {
        // Reine Zahlenwerte
        lotSize: lotSize,
        stopLossPercent: slPercent,
        takeProfitPercent: tpPercent,
        
        // Schon sauber formatierte Strings (wie in der Web-App)
        formatted: {
            lotSize: formatDecimal(lotSize),
            stopLossPercent: slPercent.toFixed(2),
            takeProfitPercent: tpPercent.toFixed(2)
        }
    };
}

/**
 * Hilfsfunktion zum sauberen Formatieren von Krypto-Dezimalstellen.
 * Verhindert zu viele Nachkommastellen bei großen Coins, lässt aber 
 * bei sehr kleinen Coins (wie SHIB oder PEPE) genug Genauigkeit.
 */
function formatDecimal(value) {
    if (value >= 100) return value.toFixed(2);
    if (value >= 1) return value.toFixed(4);
    if (value >= 0.0001) return value.toFixed(5);
    return value.toFixed(8);
}

// ==========================================
// TEST-BEISPIEL (Zum Ausführen und Testen)
// ==========================================

console.log("--- Krypto Positionsrechner ---");

// Beispiel: Trading Bitcoin mit 50$ Risiko
const riskAmount = 50;  // 50$ Risiko
const entryPrice = 60000; // Einstieg bei 60.000$
const stopLoss = 58500;   // Stop-Loss bei 58.500$

const result = calculateCryptoPosition(riskAmount, entryPrice, stopLoss);

if (result) {
    console.log(`\nEingaben:`);
    console.log(`Risiko: $${riskAmount}`);
    console.log(`Entry:  $${entryPrice}`);
    console.log(`SL:     $${stopLoss}`);
    
    console.log(`\nErgebnisse:`);
    console.log(`Lot-Größe:           ${result.formatted.lotSize}`);
    console.log(`Stop-Loss (%):       ${result.formatted.stopLossPercent}%`);
    console.log(`Take-Profit (2:1 %): ${result.formatted.takeProfitPercent}%`);
} else {
    console.log("Ungültige Eingabewerte.");
}

// Export für die Nutzung in anderen Dateien (Node.js/ES Modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateCryptoPosition, formatDecimal };
}
