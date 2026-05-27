console.log("FTscript loaded v1.0.0")

const button = document.createElement("button")
button.textContent = "Script"
button.style.position = "fixed"
button.style.top = "20px"
button.style.right = "20px"
button.style.zIndex = "9999"
document.body.appendChild(button)

button.addEventListener("click", async () => {
  const csv = performance
    .getEntriesByType("resource")
    .find(r => r.name.endsWith(".csv"))
    if (!csv) {alert("script(csv) not found")
      return}
  const csvText = await fetch(csv.name)
    .then(r => r.text())
  const actions = csvText
    .trim()
    .split("\n")
    .map(line => {const [at, pos] = line.split(",")
        return {at: Number(at), pos: Number(pos)}})
  const funscript = {version: "6.7",actions}
  const blob = new Blob([JSON.stringify(funscript, null, 2)],{ type: "application/json" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = "script.funscript.txt"
  a.click()
  URL.revokeObjectURL(url)
})