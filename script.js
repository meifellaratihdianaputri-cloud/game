function makeUp(type) {
    if (type === 'lip') {
        document.getElementById("lips").innerText = "💄";
    }
    if (type === 'blush') {
        document.getElementById("cheeks").innerText = "🌸 🌸";
    }
    if (type === 'eye') {
        alert("Eyeshadow Barbie makin cantik ✨");
    }
}

function resetMakeup() {
    document.getElementById("lips").innerText = "💋";
    document.getElementById("cheeks").innerText = "🌸 🌸";
}
