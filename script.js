const spinnerElement = document.getElementById('spinner-root')
const iframeElement = document.getElementById('iframe-service')
const READY_FALLBACK_MS = 6000

let isReady = false
let fallbackTimer = null

window.onbeforeunload = onLoading
window.addEventListener('message', onMessage)
iframeElement.onload = onFrameLoad
setCopyright()

function onLoading() {
    isReady = false
    clearTimeout(fallbackTimer)
    spinnerElement.style.display = 'block'
    iframeElement.style.display = 'none'
}

function onMessage(event) {
    if (event.source !== iframeElement.contentWindow) return
    if (event.data?.type !== 'livelib-ready') return
    onReady()
}

function onFrameLoad() {
    clearTimeout(fallbackTimer)
    fallbackTimer = setTimeout(onReady, READY_FALLBACK_MS)
}

function onReady() {
    if (isReady) return
    isReady = true
    clearTimeout(fallbackTimer)
    spinnerElement.style.display = 'none'
    iframeElement.style.display = 'block'
}

function setCopyright() {
    let year = new Date().getFullYear()
    if (year != 2024) {
        year = `2024 - ${year}`
    }
    document.getElementById('copyright').innerText = `${year} © Chimildic`
}
