'use strict'

var gListenerAdded = false

function renderMeme() {
  let meme = getMeme()
  var img = getImgById(meme.selectedImgId)
  var canvas  = document.getElementById('meme-canvas')
  var ctx = canvas.getContext('2d')

  var image = new Image()
  image.crossOrigin = 'anonymous'

  image.onload = function() {
    console.log('renderMeme: מרנדר מם על תמונה', meme.selectedImgId, '|', meme.lines.length, 'שורות')
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    drawLines(ctx, meme.lines)
    drawSelectionBox(ctx)
  }

  image.src = img.url
}

// בדיקה - נראה טוב
function drawLines(ctx, lines) {
  lines.forEach(function(line) {
    ctx.save()
    ctx.font = 'bold ' + line.size + 'px Impact, "Arial Black", sans-serif'
    ctx.textAlign   = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineJoin = 'round'
    ctx.lineWidth   = Math.max(4, line.size / 8)
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)'
    ctx.fillStyle = line.color

    // שומרים bounding box לצורך קליק ובחירה
    var tmp = ctx.measureText(line.txt)
    line.boundingW = tmp.width
    line.boundingH = line.size * 1.2

    ctx.strokeText(line.txt, line.x, line.y)
    ctx.fillText(line.txt, line.x, line.y)
    ctx.restore()
  })
}

function drawSelectionBox(ctx) {
  var meme = getMeme()
  var line = meme.lines[meme.selectedLineIdx]
  if (!line.boundingW) return

  var pad = 10
  ctx.save()
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)'
  ctx.lineWidth = 2
  ctx.setLineDash([6, 4])
  ctx.strokeRect(
    line.x - line.boundingW / 2 - pad,
    line.y - line.boundingH / 2 - pad,
    line.boundingW + pad * 2,
    line.boundingH + pad * 2
  )
  ctx.restore()
}

function initCanvasListener() {
  if (gListenerAdded) return
  var canvas = document.getElementById('meme-canvas')
  canvas.addEventListener('click', onCanvasClick)
  gListenerAdded = true
}

function onCanvasClick(e) {
  // תיקון באג - צריך לחשב סקייל כי canvas יכול להיות מוקטן ב-CSS
  var canvas = document.getElementById('meme-canvas')
  var rect = canvas.getBoundingClientRect()
  var scaleX = canvas.width / rect.width
  var scaleY = canvas.height / rect.height
  var clickX = (e.clientX - rect.left) * scaleX
  var clickY = (e.clientY - rect.top) * scaleY

  console.log('clicked at', clickX, clickY)

  var meme = getMeme()
  var pad = 10
  for (var i = 0; i < meme.lines.length; i++) {
    let line = meme.lines[i]
    if (!line.boundingW) continue
    var left   = line.x - line.boundingW / 2 - pad
    var right  = line.x + line.boundingW / 2 + pad
    var top    = line.y - line.boundingH / 2 - pad
    var bottom = line.y + line.boundingH / 2 + pad

    if (clickX >= left && clickX <= right && clickY >= top && clickY <= bottom) {
      console.log('selected line', i)
      setSelectedLine(i)
      syncControls()
      renderMeme()
      return
    }
  }
}

function syncControls() {
  var meme = getMeme()
  var line = meme.lines[meme.selectedLineIdx]
  document.getElementById('meme-text').value = line.txt
  document.getElementById('meme-color').value = line.color
}

function onAddLine() {
  addLine()
  console.log('הוספנו שורה, סה"כ:', getMeme().lines.length)
  syncControls()
  renderMeme()
}

function onSwitchLine() {
  switchLine()
  var idx = getMeme().selectedLineIdx
  console.log('switching to line', idx)
  syncControls()
  renderMeme()
}

function onTxtInput(txt) {
  console.log('onTxtInput:', txt)
  setLineTxt(txt)
  renderMeme()
}

function onColorInput(color) {
  console.log('onColorInput: צבע חדש -', color)
  setLineColor(color)
  renderMeme()
}

function onFontSizeChange(diff) {
  console.log('onFontSizeChange:', diff > 0 ? '+' + diff : diff, '| גודל חדש:', getMeme().lines[getMeme().selectedLineIdx].size + diff)
  setLineFontSize(diff)
  renderMeme()
}

// TODO: לשפר הודעת שגיאה
function onDownloadMeme() {
  console.log('onDownloadMeme: מוריד את המם כ-PNG')
  let canvas = document.getElementById('meme-canvas')
  var link = document.createElement('a')
  link.download = 'meme.png'
  try {
    link.href = canvas.toDataURL('image/png')
    link.click()
  } catch (e) {
    alert('Download failed — browser blocked cross-origin canvas export. Try serving the app from a local server.')
  }
}
