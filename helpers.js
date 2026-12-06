const els = (id) => document.getElementById(id);

const createElement = (tag, attributes={}) => {
    const element = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
        if (key === "style") {
            for (const [styleKey, styleValue] of Object.entries(value)) {
                element.style[styleKey] = styleValue;
            }
        } else if (key === "textContent") {
            element.textContent = value;
        } else {
            element.setAttribute(key, value);
        }
    }
    return element;
}
export { els, createElement };