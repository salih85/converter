
    const meter = 1;

const catogories = {
  Length: [
    {
        name: "kilometer",
        value: 1000 
    },
    {
        name: "meter",
        value: 1 
    },
    {
        name: "centimeter",
        value: 0.01 
    },
    {
        name: "millimeter",
        value: 0.001 
    },
  ],
  
  Area: [
    {
        name: "square kilometer",
        value: 1000000 
    },
    {
        name: "square meter",
        value: 1 
    },
    {
        name: "square centimeter",
        value: 0.0001
    },
    ],

  Weight: [
    {
        name: "kilogram",
        value: 1 
    },
    {
        name: "gram",
        value: 0.001 
    },
    {
        name: "milligram",
        value: 0.000001 
    },
  ],

  Volume: [
    {
        name: "liter",
        value: 1 
    },
    {
        name: "milliliter",
        value: 0.001 
    },
  ],
};

let dropdown = document.getElementById("dropdown1");
let dropdown2 = document.getElementById("dropdown2");
let dropdown3 = document.getElementById("dropdown3");

let inputLeft = document.getElementById("input-left"); 
let inputRight = document.getElementById("input-right"); 
let leftButton = document.getElementById("dropdown-left"); 
let rightButton = document.getElementById("dropdown-right") 

let currentCategory = null;
let LeftUnit = null;
let RightUnit = null;

function btnChanger(value) {
  dropdown.innerText = value;
  currentCategory = value;

  dropdown2.innerHTML = "";
  dropdown3.innerHTML = "";

  catogories[value].forEach((unit) => {

    let li1 = document.createElement("li");
    let a1 = document.createElement("a");
    a1.href = "#";
    a1.innerText = unit.name;
    a1.onclick = () =>  selectLeftUnit(unit);
    li1.append(a1);
    dropdown2.append(li1);

    let li2 = document.createElement("li");
    let a2 = document.createElement("a");
    a2.href = "#";
    a2.innerText = unit.name;
    a2.onclick = () => selectRightUnit(unit);
    li2.append(a2);
    dropdown3.append(li2);
  });
}

function selectLeftUnit(unit) {
  LeftUnit = unit;
  leftButton.innerText = unit.name;
}

function selectRightUnit(unit) {
  RightUnit = unit;
  rightButton.innerText = unit.name;
}

function convert() {

  const input = parseFloat(inputLeft.value);

  const baseValue = input * LeftUnit.value;
  const result = baseValue / RightUnit.value;

  inputRight.value = result;
}
  