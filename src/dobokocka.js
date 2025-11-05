export function kockadobas(also, felso) {
    const r = Math.floor(Math.random() * (felso - also + 1) + also);
    return r;
}