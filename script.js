window.onload = () => {
  setTimeout(() => {
    document.getElementById("intro").style.display = "none"
    document.getElementById("main").classList.remove("hidden")
  }, 3000)
}

async function download() {
  const apikey = document.getElementById("apikey").value
  const url = document.getElementById("url").value
  const result = document.getElementById("result")

  result.innerHTML = "Loading..."

  const res = await fetch("/api/download", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, apikey })
  })

  const data = await res.json()

  if (!data.status) {
    result.innerHTML = data.message
    return
  }

  const video = data.data.video?.noWatermark || data.data.video?.watermark

  result.innerHTML = `
    <video width="320" controls src="${video}"></video>
    <br><br>
    <a href="${video}" download>
      <button>Download Video</button>
    </a>
  `
}
