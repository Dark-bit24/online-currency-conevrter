const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");
const rateText = document.getElementById("rate");

// MAIN FUNCTION
async function convertMoney() {
    let value = parseFloat(amount.value);
    let from = fromCurrency.value;
    let to = toCurrency.value;

    // Validate input
    if (!value || value <= 0) {
        result.textContent = "Enter valid amount";
        rateText.textContent = "";
        return;
    }

    try {
        // ✅ STRONG + ACCURATE API
        let response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
        let data = await response.json();

        if (data.result !== "success") {
            throw new Error("API failed");
        }

        // Get correct rate
        let rate = data.rates[to];

        // Convert
        let converted = value * rate;

        // ✅ FORMAT LIKE REAL MONEY (IMPORTANT)
        let formatted = converted.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        let formattedRate = rate.toLocaleString(undefined, {
            minimumFractionDigits: 4,
            maximumFractionDigits: 6
        });

        // Display
        rateText.textContent = `1 ${from} = ${formattedRate} ${to}`;
        result.textContent = `${value} ${from} = ${formatted} ${to}`;

    } catch (error) {
        result.textContent = "Error getting live exchange rates";
        rateText.textContent = "";
    }
}

// REAL-TIME UPDATES
amount.addEventListener("input", convertMoney);
fromCurrency.addEventListener("change", convertMoney);
toCurrency.addEventListener("change", convertMoney);

// RUN ON LOAD
convertMoney();