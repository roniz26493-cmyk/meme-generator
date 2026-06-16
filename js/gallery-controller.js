'use strict'

function renderGallery() {
  console.log('renderGallery: טוען גלריה עם', getImgs().length, 'תמונות')
  let imgs = getImgs()
  var html = imgs.map(function(image) {
    return (
      '<div class="gallery-item" onclick="onImgSelect(' + image.id + ')">' +
        '<img src="' + image.url + '" alt="meme option ' + image.id + '" loading="lazy">' +
        '<div class="gallery-tags">' +
          image.keywords.map(function(kw) { return '<span>' + kw + '</span>' }).join('') +
        '</div>' +
      '</div>'
    )
  }).join('')

  document.getElementById('gallery-container').innerHTML = html
}

function onImgSelect(imgId) {
  console.log('onImgSelect: תמונה נבחרה, id =', imgId)
  setImg(imgId)

  document.getElementById('gallery-section').style.display = 'none'
  document.getElementById('meme-editor').style.display = 'flex'

  renderMeme()
  syncControls()
  initCanvasListener()
}

// חוזרים אחורה לגלריה
function onBackToGallery() {
  console.log('onBackToGallery: חוזרים לגלריה')
  document.getElementById('meme-editor').style.display = 'none'
  document.getElementById('gallery-section').style.display = 'block'
}
