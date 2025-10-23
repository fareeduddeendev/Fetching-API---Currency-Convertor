//  Toastify

const showToastify = (msg) => {

    let bg = "linear-gradient(to right, #00b09b, #96c93d)";

    if (msg.toLowerCase().includes("error")) {

        bg = "linear-gradient(to right, #ff416c, #ff4b2b)";

    } else if (msg.toLowerCase().includes("success")) {

        bg = "linear-gradient(to right, #00b09b, #96c93d)";

    } else if (msg.toLowerCase().includes("warning")) {

        bg = "linear-gradient(to right, #f7971e, #ffd200)";

    } else if (msg.toLowerCase().includes('stop')) {

        bg = "linear-gradient(to right, #1e3c72, #2a5298)";

    } else {

        bg = "linear-gradient(to right, #00b09b, #96c93d)";
    }

    Toastify({
        text: msg,
        duration: 3000,
        close: true,
        gravity: "top",  // `top` or `bottom`
        position: "center",  // `left`, `center` or `right`
        stopOnFocus: true,  // Prevents dismissing of toast on hover
        style: {

            background: bg,


        },
        onClick: function () { }  // Callback after click
    }).showToast();
}

const countryList = {
    AED: "AE",
    AFN: "AF",
    XCD: "AG",
    ALL: "AL",
    AMD: "AM",
    ANG: "AN",
    AOA: "AO",
    AQD: "AQ",
    ARS: "AR",
    AUD: "AU",
    AZN: "AZ",
    BAM: "BA",
    BBD: "BB",
    BDT: "BD",
    XOF: "BE",
    BGN: "BG",
    BHD: "BH",
    BIF: "BI",
    BMD: "BM",
    BND: "BN",
    BOB: "BO",
    BRL: "BR",
    BSD: "BS",
    NOK: "BV",
    BWP: "BW",
    BYR: "BY",
    BZD: "BZ",
    CAD: "CA",
    CDF: "CD",
    XAF: "CF",
    CHF: "CH",
    CLP: "CL",
    CNY: "CN",
    COP: "CO",
    CRC: "CR",
    CUP: "CU",
    CVE: "CV",
    CYP: "CY",
    CZK: "CZ",
    DJF: "DJ",
    DKK: "DK",
    DOP: "DO",
    DZD: "DZ",
    ECS: "EC",
    EEK: "EE",
    EGP: "EG",
    ETB: "ET",
    EUR: "FR",
    FJD: "FJ",
    FKP: "FK",
    GBP: "GB",
    GEL: "GE",
    GGP: "GG",
    GHS: "GH",
    GIP: "GI",
    GMD: "GM",
    GNF: "GN",
    GTQ: "GT",
    GYD: "GY",
    HKD: "HK",
    HNL: "HN",
    HRK: "HR",
    HTG: "HT",
    HUF: "HU",
    IDR: "ID",
    ILS: "IL",
    INR: "IN",
    IQD: "IQ",
    IRR: "IR",
    ISK: "IS",
    JMD: "JM",
    JOD: "JO",
    JPY: "JP",
    KES: "KE",
    KGS: "KG",
    KHR: "KH",
    KMF: "KM",
    KPW: "KP",
    KRW: "KR",
    KWD: "KW",
    KYD: "KY",
    KZT: "KZ",
    LAK: "LA",
    LBP: "LB",
    LKR: "LK",
    LRD: "LR",
    LSL: "LS",
    LTL: "LT",
    LVL: "LV",
    LYD: "LY",
    MAD: "MA",
    MDL: "MD",
    MGA: "MG",
    MKD: "MK",
    MMK: "MM",
    MNT: "MN",
    MOP: "MO",
    MRO: "MR",
    MTL: "MT",
    MUR: "MU",
    MVR: "MV",
    MWK: "MW",
    MXN: "MX",
    MYR: "MY",
    MZN: "MZ",
    NAD: "NA",
    XPF: "NC",
    NGN: "NG",
    NIO: "NI",
    NPR: "NP",
    NZD: "NZ",
    OMR: "OM",
    PAB: "PA",
    PEN: "PE",
    PGK: "PG",
    PHP: "PH",
    PKR: "PK",
    PLN: "PL",
    PYG: "PY",
    QAR: "QA",
    RON: "RO",
    RSD: "RS",
    RUB: "RU",
    RWF: "RW",
    SAR: "SA",
    SBD: "SB",
    SCR: "SC",
    SDG: "SD",
    SEK: "SE",
    SGD: "SG",
    SKK: "SK",
    SLL: "SL",
    SOS: "SO",
    SRD: "SR",
    STD: "ST",
    SVC: "SV",
    SYP: "SY",
    SZL: "SZ",
    THB: "TH",
    TJS: "TJ",
    TMT: "TM",
    TND: "TN",
    TOP: "TO",
    TRY: "TR",
    TTD: "TT",
    TWD: "TW",
    TZS: "TZ",
    UAH: "UA",
    UGX: "UG",
    USD: "US",
    UYU: "UY",
    UZS: "UZ",
    VEF: "VE",
    VND: "VN",
    VUV: "VU",
    YER: "YE",
    ZAR: "ZA",
    ZMK: "ZM",
    ZWD: "ZW",
};

const dropDowns = document.querySelectorAll(".dropDowns select");

const btn = document.querySelector("form button");

const outPut = document.querySelector(".msg");

for (let select of dropDowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.id === "selectFrom" && currCode === "USD") {
            newOption.selected = "selected"
        } else if (select.id === "selectTo" && currCode === "PKR") {
            newOption.selected = "selected"
        }

        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    })
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector('img');
    img.src = newSrc
}

btn.addEventListener("click", (evt) => {
    evt.preventDefault();

    let amount = document.getElementById("input");

    let amountVal = Number(amount.value.trim());


    if (amountVal <= 0) {
        showToastify("Error! Enter Amount")
    } else {
        conertCurr(amountVal);
    }

})

const conertCurr = async (amountVal) => {

    let fromCurr = document.querySelector("#selectFrom").value.toLowerCase();

    let toCurr = document.querySelector("#selectTo").value.toLowerCase();

    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurr}.json`;

    let response = await fetch(url);

    let data = await response.json();

    const rate = data[fromCurr][toCurr];

    if (!rate) {
        showToastify("Conversion rates are not available.")
        return;
    }

    const converted = Math.round((amountVal * rate));

    outPut.innerText = `${amountVal} ${fromCurr.toUpperCase()} = ${converted} ${toCurr.toUpperCase()}`

}

