import { createInterface } from 'node:readline';
import { stdin as input } from 'node:process';

const rl = createInterface({ input, crlfDelay: Infinity });

const lines = []
for await (const line of rl) {
  lines.push(line)
}


const fitsPattern = (str, ptn) => {
  const lookup = ptn.repeat(Math.floor(str.length / ptn.length) + 1).slice(0, str.length)
  return str.length === str.split("").filter((c, i) => c === "?" || c === lookup[i]).length
}

const getPtn = (str) => {
  const cmap = {}
  str.split("").forEach((c, i) => {
    cmap[c] = cmap[c] ? [...cmap[c], i] : [i]
  })
  delete cmap['?']

  const cSet = new Set(Object.keys(cmap))
  const cLen = cSet.size
  if (cLen === 0 || cLen === 1) {
    // console.log({ i: 1 , str, ptn: cLen === 1 ? Array.from(cSet)[0] : 'r', })
    const i = 1
    const ptn = cLen === 1 ? Array.from(cSet)[0] : 'r'
    console.log(`${str} ${i}`)
    return ptn
  }

  let ptn = ''

  if (str === 'vr?y') {
    debugger;
  }
  for (let i = cLen; i <= str.length; i++) {
    const ptnArr = new Array(i)
    let found = true

    loop2: for (let c in cmap) {
      for (let pos of cmap[c]) {
        const remain = pos % i
        if (ptnArr[remain] !== undefined && ptnArr[remain] !== c) {
          found = false
          break loop2
        } else {
          ptnArr[remain] = c
        }
      }
    }

    if (found) {
      ptn = Array.from(ptnArr, c => c ??= Array.from(cSet)[0]).join("")
      if (!fitsPattern(str, ptn)) {
        console.error({ msg: 'error' })
      }
      // console.log({i, line, ptn})

      return ptn
    }
  }

}

let sum = 0
for (const line of lines) {
  const ptn = getPtn(line)
  sum += ptn.length
  console.log(`${line} ${ptn.length}`)
}

console.log('p1: ' + sum)

sum = 0
const raw = lines.join('')
const ptn = getPtn(raw)
sum += ptn.length
console.log(`${ptn.length} ${ptn}`)
console.log('p2: ' + sum)
