

const inputValue = document.getElementById("input-value");

const fromUnit = document.getElementById("from-unit");

const toUnit = document.getElementById("to-unit");

const result = document.getElementById("result");

const convertButton = document.getElementById("convert-button");

const swapButton = document.getElementById("swap-button");

const resetButton = document.getElementById("reset-button");

const categoryButtons = document.querySelectorAll(".category-btn");




const units = {

    length: {
        Meter: 1,
        Kilometer: 1000,
        Centimeter: 0.01,
        Mile: 1609.344
    },

    weight: {
        Kilogram: 1,
        Gram: 0.001,
        Pound: 0.45359237
    },

    temperature: {
        Celsius: 1,
        Fahrenheit: 1,
        Kelvin: 1
    }

};

let currentCategory = "length";




function updateUnits() {

    const availableUnits = Object.keys(units[currentCategory]);

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    availableUnits.forEach(unit => {

        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);

    });

    // Select different default units
    if (availableUnits.length > 1) {
        toUnit.selectedIndex = 1;
    }

    result.textContent = "0";

}




function convertLength(value, from, to) {

    const meters = value * units.length[from];

    return meters / units.length[to];

}




function convertWeight(value, from, to) {

    const kilograms = value * units.weight[from];

    return kilograms / units.weight[to];

}




function convertTemperature(value, from, to) {

    let celsius;

    

    if (from === "Celsius") {
        celsius = value;
    }

    else if (from === "Fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    }

    else if (from === "Kelvin") {
        celsius = value - 273.15;
    }


    

    if (to === "Celsius") {
        return celsius;
    }

    else if (to === "Fahrenheit") {
        return (celsius * 9 / 5) + 32;
    }

    else if (to === "Kelvin") {
        return celsius + 273.15;
    }

}




function convert() {

    const value = Number(inputValue.value);

    const from = fromUnit.value;

    const to = toUnit.value;

    if (inputValue.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Enter a valid number!";
        return;
    }

    if (
        currentCategory === "temperature" &&
        ((from === "Kelvin" && value < 0) ||
         (from === "Celsius" && value < -273.15) ||
         (from === "Fahrenheit" && value < -459.67))
    ) {
        result.textContent = "Below absolute zero!";
        return;
    }

    let convertedValue;

    if (currentCategory === "length") {
        convertedValue = convertLength(value, from, to);
    }

    else if (currentCategory === "weight") {
        convertedValue = convertWeight(value, from, to);
    }

    else if (currentCategory === "temperature") {
        convertedValue = convertTemperature(value, from, to);
    }

    result.textContent = Number(convertedValue.toFixed(6)).toString();

}




categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory = this.dataset.category;

        updateUnits();

        inputValue.value = "";

    });

});




swapButton.addEventListener("click", function() {

    const temporaryUnit = fromUnit.value;

    fromUnit.value = toUnit.value;

    toUnit.value = temporaryUnit;

    if (inputValue.value.trim() !== "") {
        convert();
    }

});




resetButton.addEventListener("click", function() {

    inputValue.value = "";

    result.textContent = "0";

    fromUnit.selectedIndex = 0;

    toUnit.selectedIndex = 1;

});




convertButton.addEventListener("click", convert);



inputValue.addEventListener("input", function() {

    if (inputValue.value.trim() !== "") {
        convert();
    } else {
        result.textContent = "0";
    }

});




updateUnits();
