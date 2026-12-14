import {el} from "./dom.ts"

const field = el("entry") as HTMLTextAreaElement
const feed = el("feed")
const toggle = el("fix")
let fixed = false
const reviews:string[] = []

// A disposable document per review. Never parse a review in the parent page.
// Only the latest review may request one native dialog. Keep the frame sandboxed.
let pendingAlert:HTMLIFrameElement | null = null
window.addEventListener("message", event => {
  const frame = pendingAlert
  if (fixed || !frame || !feed.contains(frame) || event.source !== frame.contentWindow) return
  if (event.origin !== "null" || event.data?.type !== "review-alert" ||
      typeof event.data.message !== "string") return
  pendingAlert = null
  window.alert(event.data.message)
})

function trainingReview(text:string) {
  const frame = document.createElement("iframe")
  pendingAlert = frame
  frame.title = "Posted review"
  frame.setAttribute("sandbox","allow-scripts")
  frame.referrerPolicy = "no-referrer"
  frame.srcdoc = `<!doctype html><meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-src 'none'">
    <style>body{margin:0;font:17px/1.5 system-ui;color:#182e27;overflow-wrap:anywhere}
    aside{background:#ffebe7;color:#94241b;border-left:4px solid #bc433c;padding:12px;font-weight:bold;border-radius:6px}</style>
    <body><script>
    window.alert = function(message) {
      const text = String(message)
      window.parent.postMessage({type:"review-alert", message:text}, "*")
      const notice = document.createElement("aside")
      notice.setAttribute("role","alert")
      notice.textContent = "Script alert · " + text
      document.body.prepend(notice)
    }
    <\/script>` + text
  return frame
}

function addReview(text:string) {
  const item = document.createElement("section")
  const name = document.createElement("strong")
  name.textContent = "You"
  item.append(name)
  if (fixed) {
    const body = document.createElement("div")
    body.className = "reviewText"
    body.textContent = text
    item.append(body)
  } else {
    item.append(trainingReview(text))
  }
  feed.prepend(item)
  feed.scrollTop=0
}

function update() {
  el("count").textContent = String(reviews.length+1)
  el("mode").textContent = fixed ? "✓ Fixed · Plain text" : "Before · HTML allowed"
  el("mode").className = fixed ? "good" : "bad"
  toggle.textContent = fixed ? "Return to Before" : "Show fixed version"
  el("reuse").hidden = reviews.length===0
}
el("composer").onsubmit = event => {
  event.preventDefault()
  if (!field.value.trim()) return
  reviews.push(field.value)
  addReview(field.value)
  field.value = ""
  update()
}
el("reuse").onclick = () => {
  field.value = reviews[reviews.length-1]
  field.focus()
}
toggle.onclick = () => {
  pendingAlert = null
  fixed = !fixed
  feed.replaceChildren()
  // Do not re-execute earlier input when returning to training mode.
  if (fixed) reviews.forEach(addReview)
  else {
    field.value = reviews[reviews.length-1] ?? field.value
    reviews.length = 0
  }
  update()
}
export function resetLab() {
  pendingAlert = null
  fixed = false
  field.value = ""
  feed.replaceChildren()
  reviews.length = 0
  update()
}
resetLab()
