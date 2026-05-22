const svg = document.createElementNS("http://www.w3.org/2000/svg","svg")
svg.setAttribute("width",window.innerWidth+"")
svg.setAttribute("height",window.innerHeight+"")

const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect")
rect.setAttribute("width", "100%") 
rect.setAttribute("height", "100%") 
rect.setAttribute("fill", "black")

svg.appendChild(rect)

document.getElementById('main').appendChild(svg);

export default svg