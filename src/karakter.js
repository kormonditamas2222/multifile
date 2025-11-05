export function randomNev() {
    let nevek = ["Béla", "Anna", "János", "Diána", "Xavér"]
    return nevek[Math.floor(Math.random() * nevek.length)]
}

export function randomStat() {
    const randomNum = Math.floor(Math.random() * 20) + 6;
    return randomNum;
}