'use strict'

var gImgs = [
  { id: 1, url: 'https://loremflickr.com/500/400/beach', keywords: ['relax', 'beach'] },
  { id: 2, url: 'https://loremflickr.com/500/400/yoga', keywords: ['yoga', 'morning'] },
  { id: 3, url: 'https://loremflickr.com/500/400/sunset', keywords: ['sunset', 'golden'] },
  { id: 4, url: 'https://loremflickr.com/500/400/ocean', keywords: ['ocean', 'waves'] },
  { id: 5, url: 'https://loremflickr.com/500/400/meditation', keywords: ['meditation', 'peace'] },
  { id: 6, url: 'https://loremflickr.com/500/400/summer', keywords: ['summer', 'sun'] }
]

// המם הנוכחי
var gMeme = {
  selectedImgId: 1,
  selectedLineIdx: 0,
  lines: [
    { txt: 'Top text', size: 40, color: '#ffffff', x: 250, y: 60 },
    { txt: 'Bottom text', size: 40, color: '#ffffff', x: 250, y: 340 }
  ]
}

function getMeme() {
  return gMeme
}

function getImgs() {
  return gImgs
}

// TODO: לשפר - אולי להחזיר null במקום undefined?
function getImgById(id) {
  return gImgs.find(function (img) { return img.id === id })
}

function setImg(imgId) {
  gMeme.selectedImgId = imgId
}

function setLineTxt(txt) {
  let line = gMeme.lines[gMeme.selectedLineIdx]
  line.txt = txt
}

function setLineColor(color) {
  gMeme.lines[gMeme.selectedLineIdx].color = color
}

function setLineFontSize(diff) {
  var line = gMeme.lines[gMeme.selectedLineIdx]
  line.size = Math.max(10, line.size + diff)
}

function addLine() {
  var newLine = { txt: 'New text', size: 36, color: '#ffffff', x: 250, y: 200 }
  gMeme.lines.push(newLine)
  gMeme.selectedLineIdx = gMeme.lines.length - 1
}

// לא בטוחה אם זה הדרך הנכונה אבל עובד
function switchLine() {
  var idx2 = gMeme.selectedLineIdx
  gMeme.selectedLineIdx = (idx2 + 1) % gMeme.lines.length
}

function setSelectedLine(idx) {
  gMeme.selectedLineIdx = idx
}
