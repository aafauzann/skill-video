// Frame 1080 × 1920. Apply the same parent transform to the page and highlights.
function layout(width, height) {
  if (![width, height].every(n=>Number.isFinite(n) && n>0)) throw Error('Dimensi scan tidak valid')
  const h = Math.round(height * 884 / width)
  if (h>500) throw Error('Pisahkan ibarat di batas baris. Jangan kecilkan tulisan.')
  const top = Math.round(1050 - h/2)
  return {
    paper: {left:70, top:680, width:940, height:690},
    cover: {left:114, top:574, width:144, height:211},
    scan: {left:98, top, width:884, height:h},
    caption: {left:134, top:1316, width:812, height:102},
    subtitleTop:1480
  }
}
function sweep(scan, mark, seconds) {
  const duration = Math.min(1.2, mark.width/75 + 0.18)
  const progress = Math.max(0, Math.min(1, (seconds-mark.delaySec)/duration))
  const width = scan.width*mark.width*progress/100
  return {
    left:scan.left+scan.width*(mark.left+mark.width)/100-width,
    top:scan.top+scan.height*mark.top/100,
    width, height:scan.height*mark.height/100
  }
}
module.exports={layout,sweep}
