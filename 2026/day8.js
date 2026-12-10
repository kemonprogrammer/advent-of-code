const seed = `rhkgtncq`
const start1 = 1320
const start = start1 + Math.pow(10, 14)
let len = 16

// const seed = `abcde`
// const start = 60 + Math.pow(10, 14)
// const len = 8

let pw = seed

// let i = 0
// while (pw.length < start1 + len) {
//   pw += pw.slice(i, i + i + 1).split("").reverse().join("")
//   i++
// }
//
// console.log(`p1: ${pw.slice(start1-1, start1+len-1)}`)


function rev(num) {
  let est = Math.floor(Math.sqrt(2 * (num - seed.length)))
  if (num > (est * (est + 1)) / 2 + seed.length) {
    est += 1
  }
  return est
}

const frw = (num) => {
  return (num * (num + 1)) / 2 + seed.length
}


const getPw = (n, len) => {
  // console.log(`call n:${n}, len:${len}`)
  if (n <= seed.length) {

    if (len > seed.length) {
      console.error('len to big')
      return ''
    }
    // console.log(`n:${n}, len:${len}, ret: ${seed.slice(n - len, n)}`)
    return seed.slice(n - len, n)
  }

  let a = n - len + 1
  let b = n

  const idx = rev(n)
  const lo = frw(idx - 1) + 1
  const hi = frw(idx)

  if (lo - 1 + idx !== hi) {
    console.error("ERROR: lo or hi false")
    console.error({ lo, hi, idx })
  }


  if (a >= lo) {
    const dif = a - lo

    const nextLo = idx
    const nextHi = 2 * idx - 1

    let nextB = nextHi - dif
    let nextA = nextB - len + 1

    if (nextA >= nextLo) {
      return String(getPw(nextB, len)).split("").reverse().join("")
    }
    console.error(`ERROR: nextA:${nextA}, below lo: ${nextLo}`)
    return ''

  }
  const str = getPw(lo - 1, lo - a) + getPw(b, b - lo + 1)
  return str
}

let n = start + len - 1
console.log({ p1: getPw(start1+len-1, len) })
console.log({ p2: getPw(n, len) })
