
let ouputScreen = document.getElementById("output-screen");

function display(num) {
    ouputScreen.value += num;
}

function calculate() {
    try {
        ouputScreen.value = eval(ouputScreen.value)
    }
    catch (err) { alert('Invalid') }
}
function Clear() {
    ouputScreen.value = "";
}
function del() {
    ouputScreen.value = ouputScreen.value.slice(0, -1)
}