const smas = document.getElementById("darkclass");
const racebox = document.getElementById("charRace");
const charName = document.getElementById("charName");
const charAge = document.getElementById("charAge");
const charClass = document.getElementById("class");
const charGuild = document.getElementById("guilds");
let charSex = document.getElementsByName("charSex");

window.addEventListener("load", () => {
  const thememode = localStorage.getItem("savedElementClass");
  if (thememode) {
    smas.className = thememode;
  }
  if (thememode === "dark-mode") {
    document.getElementById("themebtn").checked = true;
  }
  racebox.value = "human";
  charGuild.value = "no-guild";
});

function toggleDarkMode() {
  if (themebtn.checked) {
    smas.classList.add("dark-mode");
  } else {
    smas.classList.remove("dark-mode");
  }
  const currentClass = smas.className;
  localStorage.setItem("savedElementClass", currentClass);
}

themebtn.onchange = toggleDarkMode;

//update character image
function updateCharImage() {
  const selectedRace = charRace.value;
  const charImage = document.getElementById("charImage");
  if (charSex[0].checked) {
    charImage.src = `images/${selectedRace}.jpg`;
  } else {
    charImage.src = `images/${selectedRace}-female.jpg`;
  }
}

charSex[0].onchange = updateCharImage;
charSex[1].onchange = updateCharImage;
charRace.onchange = updateCharImage;

//update guild image
function updateGuildImage() {
  const selectedGuild = guilds.value;
  const guildImage = document.getElementById("guildImage");
  guildImage.src = `images/${selectedGuild}.jpg`;
}

guilds.onchange = updateGuildImage;

//toggle stats display
const statd = document.getElementById("stats");
function randomStats() {
  if (statbtn.checked) {
    statd.style.display = "none";
  } else {
    statd.style.display = "block";
  }
}

statbtn.onchange = randomStats;
statbtn2.onchange = randomStats;

//stat variables
let statp = 15;
let intp = 8;
let strp = 8;
let conp = 8;
let dexp = 8;
let charp = 8;
let wisp = 8;
const intval = document.getElementById("intval");
const strval = document.getElementById("strval");
const conval = document.getElementById("conval");
const dexval = document.getElementById("dexval");
const charval = document.getElementById("charval");
const wisval = document.getElementById("wisval");
const pr = document.getElementById("pr");

//update stat display
function updateStatDisplay() {
  intval.textContent = intp;
  strval.textContent = strp;
  conval.textContent = conp;
  dexval.textContent = dexp;
  charval.textContent = charp;
  wisval.textContent = wisp;
  pr.textContent = statp;
}

//add stat points
function addStat(stat) {
  if (statp > 0) {
    if (stat === "int") {
      intp += 1;
    } else if (stat === "str") {
      strp += 1;
    } else if (stat === "con") {
      conp += 1;
    } else if (stat === "dex") {
      dexp += 1;
    } else if (stat === "char") {
      charp += 1;
    } else if (stat === "wis") {
      wisp += 1;
    }
    statp -= 1;
    updateStatDisplay();
  } else {
    alert("No more stat points to allocate!");
  }
}

//subtract stat points
function subStat(stat) {
  if (stat === "int") {
    if (intp > 8) {
      intp -= 1;
      statp += 1;
    }
  } else if (stat === "str") {
    if (strp > 8) {
      strp -= 1;
      statp += 1;
    }
  } else if (stat === "con") {
    if (conp > 8) {
      conp -= 1;
      statp += 1;
    }
  } else if (stat === "dex") {
    if (dexp > 8) {
      dexp -= 1;
      statp += 1;
    }
  } else if (stat === "char") {
    if (charp > 8) {
      charp -= 1;
      statp += 1;
    }
  } else if (stat === "wis") {
    if (wisp > 8) {
      wisp -= 1;
      statp += 1;
    }
  }
  updateStatDisplay();
}

function generateChar() {
  if (charName.value === "") {
    alert("Please enter a character name!");
    return;
  }
  if (charAge.value === "") {
    alert("Please enter a character age!");
    return;
  }
  if (statp > 0 && statbtn2.checked) {
    alert("Please allocate all stat points before generating!");
    return;
  }
  if (statbtn.checked) {
    const min = 3;
    const max = 18;
    intp = Math.floor(Math.random() * (max - min + 1)) + min;
    strp = Math.floor(Math.random() * (max - min + 1)) + min;
    dexp = Math.floor(Math.random() * (max - min + 1)) + min;
    conp = Math.floor(Math.random() * (max - min + 1)) + min;
    charp = Math.floor(Math.random() * (max - min + 1)) + min;
    wisp = Math.floor(Math.random() * (max - min + 1)) + min;
  }

  document.getElementById("charInfo").style.display = "none";
  document.getElementById("generate").style.display = "none";
  document.getElementById("charSheet").style.display = "block";
  document.getElementById("charNamet").textContent = charName.value;
  document.getElementById("charAget").textContent = charAge.value;
  document.getElementById("charRacet").textContent = charRace.value;
  if (charSex[0].checked) {
    document.getElementById("charSext").textContent = "Male";
  } else {
    document.getElementById("charSext").textContent = "Female";
  }
  document.getElementById("charClasst").textContent = charClass.value;
  document.getElementById("charGuildt").textContent = charGuild.value;
  document.getElementById("charIntt").textContent = intp;
  document.getElementById("charStrt").textContent = strp;
  document.getElementById("charDext").textContent = dexp;
  document.getElementById("charCon").textContent = conp;
  document.getElementById("charChar").textContent = charp;
  document.getElementById("charWisp").textContent = wisp;
}

function reloadPage() {
  location.reload();
  charName.value = "";
  charAge.value = "";
  racebox.value = "human";
  charClass.value = "warrior";
  charGuild.value = "no-guild";
}
