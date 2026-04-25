let login = prompt("Loggin:");
if (login === "Admin") {
  let pass = prompt("Password:");
  if (pass === "Господар") {
    alert("Ласкаво просимо!");
  } else if (pass === "" || pass === null) {
    alert("Скасовано");
  } else {
    alert("Неправильний пароль");
  }
} else if (login === "" || login === null) {
  alert("Скасовано");
} else {
  alert("I dont know you");
}
