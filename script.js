const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const amountInput = document.getElementById("amount");

const result = document.getElementById("result");

const rateInfo = document.getElementById("rateInfo");

const historyList = document.getElementById("historyList");

const loader = document.getElementById("loader");

let currencyList = [];

async function loadCurrencies() {

    try {

        const response =
        await fetch(
            "https://open.er-api.com/v6/latest/USD"
        );

        const data =
        await response.json();

        currencyList =
        Object.keys(data.rates);

        currencyList.forEach(currency => {

            fromCurrency.innerHTML +=
            `<option value="${currency}">
                ${currency}
            </option>`;

            toCurrency.innerHTML +=
            `<option value="${currency}">
                ${currency}
            </option>`;
        });

        fromCurrency.value = "USD";
        toCurrency.value = "INR";

    } catch(error) {

        alert(
            "Failed to load currencies."
        );
    }
}

async function convertCurrency() {

    const amount =
    Number(amountInput.value);

    const from =
    fromCurrency.value;

    const to =
    toCurrency.value;

    if(amount <= 0){

        result.textContent =
        "Enter valid amount";

        return;
    }

    loader.classList.remove("hidden");

    try{

        const response =
        await fetch(
            `https://open.er-api.com/v6/latest/${from}`
        );

        const data =
        await response.json();

        const rate =
        data.rates[to];

        const converted =
        (amount * rate).toFixed(2);

        result.textContent =
        `${amount} ${from} = ${converted} ${to}`;

        rateInfo.textContent =
        `1 ${from} = ${rate.toFixed(4)} ${to}`;

        saveHistory(
            `${amount} ${from} ➜ ${converted} ${to}`
        );

    }catch(error){

        result.textContent =
        "Unable to fetch exchange rates.";

    }

    loader.classList.add("hidden");
}

function saveHistory(entry){

    let history =
    JSON.parse(
        localStorage.getItem(
            "currencyHistory"
        )
    ) || [];

    history.unshift(entry);

    history = history.slice(0,5);

    localStorage.setItem(
        "currencyHistory",
        JSON.stringify(history)
    );

    displayHistory();
}

function displayHistory(){

    const history =
    JSON.parse(
        localStorage.getItem(
            "currencyHistory"
        )
    ) || [];

    historyList.innerHTML = "";

    history.forEach(item => {

        const li =
        document.createElement("li");

        li.textContent = item;

        historyList.appendChild(li);
    });
}

document
.getElementById("convertBtn")
.addEventListener(
    "click",
    convertCurrency
);

document
.getElementById("swapBtn")
.addEventListener(
    "click",
    () => {

        const temp =
        fromCurrency.value;

        fromCurrency.value =
        toCurrency.value;

        toCurrency.value =
        temp;
    }
);

loadCurrencies();
displayHistory();